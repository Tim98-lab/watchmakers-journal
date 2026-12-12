/** Lit un fichier choisi par l'utilisateur et vérifie qu'il s'agit bien d'un PDF. */
export async function readPdfFile(file: File): Promise<ArrayBuffer> {
  const data = await file.arrayBuffer()
  const head = new Uint8Array(data.slice(0, 1024))
  if (!String.fromCharCode(...head).includes('%PDF-')) {
    throw new Error('Ce fichier n’est pas un PDF.')
  }
  return data
}

/** Message clair pour un échec d'écriture (quota dépassé, navigation privée). */
export function storageErrorMessage(err: unknown): string {
  if (err instanceof DOMException && err.name === 'QuotaExceededError') {
    return 'Espace de stockage insuffisant sur cet appareil pour ce document.'
  }
  return err instanceof Error ? err.message : 'Enregistrement impossible.'
}
