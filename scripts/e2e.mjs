// Tests fonctionnels de bout en bout, sans dépendance supplémentaire.
//
// Lance la version compilée (vite preview), un Edge ou Chrome sans interface piloté par le
// protocole DevTools (WebSocket natif de Node ≥ 22), au format iPhone (390 × 844), puis :
// import et lecture d'un PDF, recherche, signets, liens vers les composants, progression, aventure des Chroniques,
// sauvegarde des interventions, Journal ; enfin arrêt du serveur et vérification hors connexion.
//
// Prérequis : `npm run build`. Navigateur : variable BROWSER, sinon Edge ou Chrome aux emplacements usuels.
// Usage : npm run test:e2e

import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const PORT = 4174
const BASE = `http://localhost:${PORT}/`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const CANDIDATES = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/microsoft-edge',
].filter(Boolean)
const browserPath = CANDIDATES.find((p) => existsSync(p))
if (!browserPath) {
  console.error('Aucun navigateur Chromium trouvé : définissez la variable BROWSER.')
  process.exit(2)
}
if (!existsSync('dist/index.html')) {
  console.error('dist/ absent : lancez d’abord npm run build.')
  process.exit(2)
}

/** PDF de test de trois pages, écrit à la main (texte Helvetica). */
function makePdf(path) {
  const pages = [
    ['Traite de test', "De l'echappement a ancre et du balancier."],
    ['Chapitre II', 'Le spiral et la raquette reglent la marche.'],
    ['Chapitre III', 'Echappement libre : le balancier oscille librement.'],
  ]
  const objs = ['<< /Type /Catalog /Pages 2 0 R >>']
  objs.push(`<< /Type /Pages /Kids [${pages.map((_, i) => `${4 + i * 2} 0 R`).join(' ')}] /Count ${pages.length} >>`)
  objs.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>')
  pages.forEach(([title, body], i) => {
    objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 420 595] /Resources << /Font << /F1 3 0 R >> >> /Contents ${5 + i * 2} 0 R >>`)
    const s = `BT /F1 22 Tf 40 520 Td (${title}) Tj ET BT /F1 13 Tf 40 480 Td (${body}) Tj ET`
    objs.push(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`)
  })
  let out = '%PDF-1.4\n'
  const offsets = []
  objs.forEach((o, i) => {
    offsets.push(out.length)
    out += `${i + 1} 0 obj\n${o}\nendobj\n`
  })
  const xref = out.length
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  writeFileSync(path, out, 'latin1')
}

const work = mkdtempSync(join(tmpdir(), 'wj-e2e-'))
const pdfPath = join(work, 'traite-test.pdf')
makePdf(pdfPath)

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' })
const browser = spawn(
  browserPath,
  ['--headless=new', '--remote-debugging-port=0', '--enable-unsafe-swiftshader', `--user-data-dir=${join(work, 'profile')}`, '--window-size=390,844', 'about:blank'],
  { stdio: 'ignore' },
)

/** Arrête le serveur. */
function stop(child) {
  if (child.exitCode !== null) return
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' })
  else child.kill('SIGKILL')
}

/** Arrête tous les processus du navigateur lancés avec le profil temporaire (il se relance en sous-processus). */
function stopBrowser() {
  stop(browser)
  if (process.platform === 'win32') {
    const script = `Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*${work}*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`
    spawnSync('powershell', ['-NoProfile', '-Command', script], { stdio: 'ignore' })
  } else {
    spawnSync('pkill', ['-f', work], { stdio: 'ignore' })
  }
}

async function waitFor(fn, label, timeout = 20000) {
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

const results = []
const check = (label, ok) => {
  results.push({ label, ok })
  console.log(`${ok ? '  ok ' : '  ÉCHEC'}  ${label}`)
}

let ws
try {
  await waitFor(async () => (await fetch(BASE)).ok, 'serveur de prévisualisation')
  // Port choisi par le navigateur, inscrit dans son profil : jamais de connexion à une instance étrangère.
  const cdpPort = await waitFor(() => readFileSync(join(work, 'profile', 'DevToolsActivePort'), 'utf8').split('\n')[0], 'port DevTools')
  const target = await waitFor(async () => (await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json()).find((t) => t.type === 'page'), 'navigateur')
  ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r) => ws.addEventListener('open', r))
  let id = 0
  const pending = new Map()
  ws.addEventListener('message', (e) => {
    const msg = JSON.parse(e.data)
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg)
      pending.delete(msg.id)
    }
  })
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id
      pending.set(n, (m) => (m.error ? reject(new Error(`${method} : ${m.error.message}`)) : resolve(m.result)))
      ws.send(JSON.stringify({ id: n, method, params }))
    })
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
    return r.result.value
  }
  const go = async (hash) => {
    await send('Page.navigate', { url: `${BASE}#${hash}` })
    await waitFor(() => evaluate(`location.hash === '#' + ${JSON.stringify(hash)}`), `adresse ${hash}`)
    await sleep(600)
  }
  /** Attend qu'une expression soit vraie dans la page. */
  const until = (expression, label, timeout) => waitFor(() => evaluate(expression), label, timeout)
  const click = (selector, text) =>
    evaluate(`(() => {
      const els = [...document.querySelectorAll(${JSON.stringify(selector)})]
      const el = ${text ? `els.find((e) => e.textContent.includes(${JSON.stringify(text)}))` : 'els[0]'}
      if (!el) throw new Error('élément introuvable : ' + ${JSON.stringify(`${selector} ${text ?? ''}`)})
      el.click()
      return true
    })()`)
  const type = async (selector, text) => {
    await evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`)
    await send('Input.insertText', { text })
  }
  const step = async (label, fn) => {
    try {
      check(label, (await fn()) !== false)
    } catch (err) {
      const where = await evaluate(`location.hash + ' | ' + document.body.innerText.replace(/\\s+/g, ' ').slice(0, 160) + ' | img: ' + (document.querySelector('.licensed img')?.currentSrc ?? '-') + ' ' + (document.querySelector('.licensed img')?.complete ?? '')`).catch(() => '?')
      check(`${label} (${err.message})\n        ${where}`, false)
    }
  }

  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true })

  console.log('En ligne')
  await go('/')
  await step('accueil et Service Worker actif', () =>
    until(`navigator.serviceWorker.ready.then(() => !!navigator.serviceWorker.controller || (location.reload(), false))`, 'service worker'),
  )
  await sleep(1500)

  await step('Bibliothèque : import d’un PDF puis ouverture du lecteur', async () => {
    await go('/bibliotheque')
    await until(`!!document.querySelector('button') && [...document.querySelectorAll('button')].some((b) => b.textContent.includes('Importer un PDF'))`, 'bouton import')
    await click('button', 'Importer un PDF')
    const doc = await send('DOM.getDocument')
    const { nodeId } = await waitFor(async () => {
      const r = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: 'input[type=file]' })
      return r.nodeId ? r : null
    }, 'champ fichier')
    await send('DOM.setFileInputFiles', { nodeId, files: [pdfPath] })
    await sleep(200)
    await click('.import-form button[type=submit]')
    await until(`location.hash.startsWith('#/bibliotheque/lire/') && (document.querySelector('.pdf-canvas canvas')?.width ?? 0) > 100`, 'lecteur')
    return (await evaluate(`document.querySelector('.reader__page .mono').textContent`)) === '/ 3'
  })

  await step('signet et annotation sur la page 2', async () => {
    await click('button[aria-label="Page suivante"]')
    await click('.marks button', 'Marquer la page 2')
    await type('.marks__form textarea', 'Raquette : voir chapitre II.')
    await click('.marks__form button[type=submit]')
    await until(`document.querySelectorAll('.marks__go').length === 2`, 'signets')
  })

  await step('recherche plein texte (accents ignorés)', async () => {
    await click('[role=tab]', 'Recherche')
    await type('.search-form input', 'échappement')
    await click('.search-form button[type=submit]')
    await until(`[...document.querySelectorAll('.search-hits .mono')].map((e) => e.textContent).join() === 'p. 1,p. 3'`, 'résultats')
  })

  await step('lien du document vers la fiche « Ancre » du 6497', async () => {
    await click('[role=tab]', 'Fiche et liens')
    await until(`!!document.querySelector('.doc-settings__links')`, 'fiche')
    await evaluate(`[...document.querySelectorAll('.doc-settings__links label')].find((l) => l.textContent.includes('Ancre')).querySelector('input').click()`)
    await click('.doc-settings button[type=submit]')
    await sleep(500)
    await go('/atelier/calibres/unitas-6497?piece=ancre')
    await until(`document.querySelector('#piece-ancre')?.textContent.includes('Documents de la Bibliothèque')`, 'fiche Ancre')
  })

  await step('le lien ne déborde pas sur l’ancre d’un autre calibre (2824-2)', async () => {
    await go('/atelier/calibres/eta-2824-2?piece=ancre')
    await until(`!!document.querySelector('#piece-ancre')?.open`, 'fiche Ancre du 2824-2')
    await sleep(800)
    await until(`!document.querySelector('#piece-ancre').textContent.includes('Documents de la Bibliothèque')`, 'pas de document')
  })

  await step('Académie : réponse conservée après rechargement', async () => {
    await go('/academie/anatomie/bati')
    await until(`!!document.querySelector('.quiz__choice')`, 'leçon')
    await click('.quiz__choice')
    await sleep(400)
    await send('Page.reload')
    await until(`document.querySelectorAll('.quiz__feedback').length >= 1`, 'réponse relue')
  })

  await step('Atelier : intervention sauvegardée puis reprise depuis le Journal', async () => {
    await go('/atelier/calibres/unitas-6497/intervention?cas=revision')
    await until(`!!document.querySelector('.toolrail [aria-label="Remontoir"]')`, 'établi', 30000)
    await click('.toolrail [aria-label="Remontoir"]')
    await until(`[...document.querySelectorAll('.toolctx button')].some((b) => b.textContent === 'Désarmer')`, 'remontoir')
    await click('.toolctx button', 'Désarmer')
    await sleep(800)
    await go('/journal')
    await until(`document.querySelectorAll('#interventions-title ~ .journal-list .journal-item').length === 1`, 'Journal').catch(async (e) => {
      throw new Error(`${e.message} ; interventions en base : ${await evaluate(`new Promise((r) => { const q = indexedDB.open('watchmakers-journal'); q.onsuccess = () => { const t = q.result.transaction('interventions').objectStore('interventions').getAll(); t.onsuccess = () => r(JSON.stringify(t.result.map((x) => [x.id.slice(0, 8), x.scenarioId, x.state.step, x.startedAt % 100000, x.updatedAt % 100000, x.finishedAt]))) } })`)}`)
    })
    await click('.journal-item a', 'Reprendre')
    await until(`/désarmé/.test(document.querySelector('.workbench__status-info')?.textContent ?? '')`, 'reprise', 30000)
  })

  await step('Atelier : jeu de montage, étape reprise après rechargement', async () => {
    await go('/atelier/calibres/unitas-6497/montage')
    await until(`!!document.querySelector('.stage button')`, 'étapes')
    await click('.stage button', 'Compagnon')
    await until(`!!document.querySelector('.montage__tray')`, 'plateau')
    await click('.montage__choice', 'Pignon de remontoir')
    await click('.montage__actions button', 'Poser')
    await until(`document.querySelector('.montage__gauge')?.textContent.includes('1/12')`, 'pièce posée')
    await sleep(400)
    await send('Page.reload')
    return until(`document.querySelector('.montage__gauge')?.textContent.includes('1/12')`, 'reprise du montage')
  })

  await step('Musée : photographie affichée (et mise en cache)', async () => {
    await go('/musee/harrison-h4')
    await until(`(document.querySelector('.licensed img')?.naturalWidth ?? 0) > 0`, 'image')
  })

  await step('Chroniques : aventure jouée, indice conservé après rechargement', async () => {
    await go('/chroniques/longitude/aventure')
    await until(`!!document.querySelector('.intro')`, 'introduction')
    await click('.intro button', 'Commencer')
    await sleep(500)
    // Les zones du décor sont des éléments SVG : on simule le toucher par un événement.
    await evaluate(`document.querySelector('[aria-label="Examiner : Journal de bord de la Constance"]').dispatchEvent(new MouseEvent('click', { bubbles: true }))`)
    await until(`document.querySelector('.examine__title')?.textContent.includes('Journal de bord')`, 'examen')
    await sleep(500)
    await send('Page.reload')
    await until(`!!document.querySelector('.scene svg') && !document.querySelector('.intro')`, 'reprise de la partie')
    await click('button', 'Carnet')
    return until(`document.querySelector('.notebook')?.textContent.includes('Midi à bord, le 12 juin')`, 'indice au carnet')
  })

  console.log('Hors connexion (serveur arrêté)')
  stop(server)
  await sleep(1000)
  const offline = [
    ['accueil', '/', `!!document.querySelector('h1')`],
    ['leçon avec figure interactive', '/academie/regulation/positions', `!!document.querySelector('.plate svg')`],
    ['enquête', '/chroniques/longitude', `document.querySelector('h1')?.textContent.includes('longitude')`],
    ['aventure : décor et partie sauvegardée', '/chroniques/longitude/aventure', `!!document.querySelector('.scene svg') && !!document.querySelector('.hotspot--seen')`],
    ['fiche du Musée et sa photographie', '/musee/harrison-h4', `(document.querySelector('.licensed img')?.naturalWidth ?? 0) > 0`],
    ['Atelier : nomenclature du 6497', '/atelier/calibres/unitas-6497', `!!document.querySelector('#piece-ancre')`],
    ['Atelier : jeu de montage', '/atelier/calibres/eta-2824-2/montage', `document.querySelectorAll('.stage').length === 6`],
    ['Bibliothèque : lecture du PDF importé', '/bibliotheque', null],
    ['Journal', '/journal', `document.querySelectorAll('.achievement').length > 0`],
  ]
  for (const [label, hash, expr] of offline) {
    await step(`hors connexion : ${label}`, async () => {
      await go(hash)
      await send('Page.reload')
      await sleep(800)
      if (expr) return until(expr, label)
      await until(`!!document.querySelector('.entry-card[href*="lire"]')`, 'liste des documents')
      await click('.entry-card[href*="lire"]')
      return until(`(document.querySelector('.pdf-canvas canvas')?.width ?? 0) > 100`, 'rendu du PDF')
    })
  }
} catch (err) {
  check(`exécution interrompue : ${err.message}`, false)
} finally {
  ws?.close()
  stopBrowser()
  stop(server)
  await sleep(500)
  try {
    rmSync(work, { recursive: true, force: true })
  } catch {
    /* profil encore verrouillé : dossier temporaire du système */
  }
}

const failed = results.filter((r) => !r.ok).length
console.log(`\n${results.length - failed}/${results.length} vérifications réussies`)
process.exit(failed ? 1 : 0)
