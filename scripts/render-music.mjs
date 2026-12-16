// Fabrique les fichiers de musique (src/assets/audio/*.aac) à partir des partitions (src/services/audio/themes).
// À relancer après toute modification d'une partition ou d'un instrument : npm run render-music
//
// Aucune dépendance : le calcul et l'encodage AAC sont faits par Microsoft Edge, sans interface
// (EDGE_PATH pour un autre emplacement), piloté comme dans scripts/e2e.mjs.
import { spawn, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const PORT = 5199
const BASE = `http://localhost:${PORT}/`
const OUT = 'src/assets/audio'
const EDGE = process.env.EDGE_PATH ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const work = mkdtempSync(join(tmpdir(), 'wj-music-'))

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
const browser = spawn(EDGE, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(work, 'profile')}`, 'about:blank'], { stdio: 'ignore' })

async function waitFor(fn, label, timeout = 30000) {
  const start = Date.now()
  for (;;) {
    try {
      const v = await fn()
      if (v) return v
    } catch {
      /* pas encore prêt */
    }
    if (Date.now() - start > timeout) throw new Error(`Délai dépassé : ${label}`)
    await sleep(250)
  }
}

/** Exécuté dans la page : calcule, encode et relit un morceau. */
async function renderInPage(id) {
  const { THEMES } = await import('/src/services/audio/themes/index.ts')
  const { renderLoop, fingerprint, RENDER_RATE } = await import('/src/services/audio/prerender.ts')
  const { LOOP_MARGIN } = await import('/src/services/audio/music.ts')
  const sources = await Promise.all(['instruments', 'reverb', 'notes'].map(async (m) => (await import(`/src/services/audio/${m}.ts?raw`)).default))
  const theme = THEMES[id]
  const { loop, channels } = await renderLoop(theme)
  let peak = 0
  for (const d of channels) for (const v of d) peak = Math.max(peak, Math.abs(v))

  const parts = []
  let failure = null
  const encoder = new AudioEncoder({
    output: (chunk) => {
      const b = new Uint8Array(chunk.byteLength)
      chunk.copyTo(b)
      parts.push(b)
    },
    error: (e) => (failure = e),
  })
  encoder.configure({ codec: 'mp4a.40.2', sampleRate: RENDER_RATE, numberOfChannels: 2, bitrate: 96000, aac: { format: 'adts' } })
  const total = channels[0].length
  for (let at = 0; at < total; at += 4800) {
    const n = Math.min(4800, total - at)
    const data = new Float32Array(n * 2)
    data.set(channels[0].subarray(at, at + n), 0)
    data.set(channels[1].subarray(at, at + n), n)
    encoder.encode(new AudioData({ format: 'f32-planar', sampleRate: RENDER_RATE, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round((at / RENDER_RATE) * 1e6), data }))
  }
  await encoder.flush()
  if (failure) throw failure
  const bytes = new Uint8Array(parts.reduce((s, p) => s + p.length, 0))
  let offset = 0
  for (const p of parts) {
    bytes.set(p, offset)
    offset += p.length
  }

  // Relecture du fichier encodé : le raccord de boucle doit être indiscernable du reste.
  const decoded = await new OfflineAudioContext(2, 1, RENDER_RATE).decodeAudioData(bytes.slice().buffer)
  const d = decoded.getChannelData(0)
  const a = Math.round(LOOP_MARGIN * RENDER_RATE)
  const b = Math.round((LOOP_MARGIN + loop) * RENDER_RATE)
  // Écart entre le signal au début de la boucle et le même passage un tour plus loin.
  const span = Math.round(0.2 * RENDER_RATE)
  let diff = 0
  let energy = 0
  for (let i = 0; i < span; i++) {
    diff += (d[a + i] - d[b + i]) ** 2
    energy += d[a + i] ** 2
  }
  // Marche au raccord, comparée à la plus grande marche voisine entre deux échantillons.
  let step = 0
  for (let i = -2000; i < 2000; i++) step = Math.max(step, Math.abs(d[a + i + 1] - d[a + i]))
  let text = ''
  for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return {
    loop,
    hash: fingerprint(theme, sources),
    base64: btoa(text),
    check: { peak, seconds: decoded.duration, loopError: Math.sqrt(diff / energy), seam: Math.abs(d[a] - d[b - 1]) / step },
  }
}

let ws
let code = 1
try {
  await waitFor(async () => (await fetch(BASE)).ok, 'serveur de développement')
  const port = await waitFor(() => readFileSync(join(work, 'profile', 'DevToolsActivePort'), 'utf8').split('\n')[0], 'navigateur')
  const target = await waitFor(async () => (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'), 'page')
  ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r) => ws.addEventListener('open', r))
  let seq = 0
  const pending = new Map()
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data)
    pending.get(m.id)?.(m)
    pending.delete(m.id)
  })
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++seq
      pending.set(id, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)))
      ws.send(JSON.stringify({ id, method, params }))
    })
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
    return r.result.value
  }
  // Page vide du même serveur : l'application elle-même n'est pas lancée.
  await send('Page.navigate', { url: `${BASE}icons/logo.svg` })
  await sleep(1000)
  const ids = await evaluate(`import('/src/services/audio/themes/index.ts').then((m) => Object.keys(m.THEMES))`)
  mkdirSync(OUT, { recursive: true })
  const manifest = {}
  let size = 0
  for (const id of ids) {
    const { loop, hash, base64, check } = await evaluate(`(${renderInPage})(${JSON.stringify(id)})`)
    const bytes = Buffer.from(base64, 'base64')
    if (check.peak > 1) throw new Error(`${id} : niveau trop élevé (${check.peak.toFixed(2)}), le son saturerait`)
    if (check.loopError > 0.1) throw new Error(`${id} : raccord de boucle audible (écart ${check.loopError.toFixed(3)})`)
    writeFileSync(join(OUT, `${id}.aac`), bytes)
    manifest[id] = { loop, hash }
    size += bytes.length
    console.log(
      `${id.padEnd(15)} ${loop.toFixed(1).padStart(5)} s  ${(bytes.length / 1024).toFixed(0).padStart(4)} Ko  crête ${check.peak.toFixed(2)}  écart au raccord ${check.loopError.toFixed(4)}  marche ${check.seam.toFixed(2)}`,
    )
  }
  writeFileSync(join(OUT, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`${ids.length} morceaux, ${(size / 1048576).toFixed(2)} Mo`)
  code = 0
} catch (e) {
  console.error(e)
} finally {
  ws?.close()
  for (const c of [server, browser]) spawnSync('taskkill', ['/pid', String(c.pid), '/T', '/F'], { stdio: 'ignore' })
  process.exit(code)
}
