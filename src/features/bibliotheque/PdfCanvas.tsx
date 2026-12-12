import { useEffect, useRef, useState } from 'react'
import type { PdfDocument } from '../../services/pdf/pdf'

interface PdfCanvasProps {
  doc: PdfDocument
  page: number
  /** 1 = largeur de l'écran. */
  zoom: number
}

/** Limite de pixels du canevas : les iPhone refusent les canevas trop grands. */
const MAX_CANVAS_PIXELS = 16_000_000

/** Rendu d'une page sur un canevas, ajusté à la largeur disponible puis zoomé. */
export function PdfCanvas({ doc, page, zoom }: PdfCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [width, setWidth] = useState(0)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.floor(entry.contentRect.width))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || width === 0) return
    let cancelled = false
    let task: { cancel: () => void; promise: Promise<void> } | null = null
    void (async () => {
      try {
        const p = await doc.getPage(page)
        if (cancelled) return
        const base = p.getViewport({ scale: 1 })
        const cssScale = (width / base.width) * zoom
        let ratio = Math.min(window.devicePixelRatio || 1, 2)
        const pixels = base.width * base.height * (cssScale * ratio) ** 2
        if (pixels > MAX_CANVAS_PIXELS) ratio *= Math.sqrt(MAX_CANVAS_PIXELS / pixels)
        const viewport = p.getViewport({ scale: cssScale * ratio })
        canvas.width = Math.floor(viewport.width)
        canvas.height = Math.floor(viewport.height)
        canvas.style.width = `${Math.floor(viewport.width / ratio)}px`
        canvas.style.height = `${Math.floor(viewport.height / ratio)}px`
        task = p.render({ canvas, viewport })
        await task.promise
        if (!cancelled) setError(null)
      } catch (err) {
        if (cancelled || (err instanceof Error && err.name === 'RenderingCancelledException')) return
        setError(err instanceof Error ? err.message : 'Rendu impossible.')
      }
    })()
    return () => {
      cancelled = true
      task?.cancel()
    }
  }, [doc, page, zoom, width])

  return (
    <div ref={wrapRef} className="pdf-canvas">
      <div className="pdf-canvas__scroll">
        <canvas ref={canvasRef} aria-label={`Page ${page}`} role="img" />
      </div>
      {error && <p className="notice">Page non affichable : {error}</p>}
    </div>
  )
}
