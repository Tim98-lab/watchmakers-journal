import { useState } from 'react'
import { exportBackup, importBackup, parseBackup } from '../../services/journal/backup'
import { replaceAnswers } from '../../services/progress/answers'
import { loadAnswers, notifyDataChanged } from '../../services/storage/repositories'

/** Sauvegarde et restauration du Journal dans un fichier (aucun serveur). */
export function BackupSection() {
  const [message, setMessage] = useState<string | null>(null)

  const download = async () => {
    try {
      const backup = await exportBackup()
      const blob = new Blob([JSON.stringify(backup, null, 1)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `journal-horloger-${backup.exportedAt.slice(0, 10)}.json`
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
      setMessage('Sauvegarde créée.')
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Sauvegarde impossible.')
    }
  }

  const restore = async (file: File) => {
    try {
      const backup = parseBackup(await file.text())
      await importBackup(backup)
      replaceAnswers(await loadAnswers())
      notifyDataChanged(['answers', 'interventions', 'notes', 'favorites', 'study', 'adventures', 'assemblies'])
      setMessage(
        `Restauration terminée : ${backup.interventions.length} intervention(s), ${backup.notes.length} note(s), ${backup.favorites.length} favori(s), ${backup.answers.length} réponse(s).`,
      )
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Restauration impossible.')
    }
  }

  return (
    <div className="backup">
      <p>
        Le Journal vit dans ce navigateur. Une sauvegarde régulière le protège d’un effacement et permet de le transférer
        sur un autre appareil. Les PDF de la Bibliothèque n’y figurent pas : il faut les réimporter.
      </p>
      <div className="journal-item__actions">
        <button type="button" className="btn" onClick={() => void download()}>
          Sauvegarder
        </button>
        <label className="btn btn--quiet">
          Restaurer…
          <input
            type="file"
            accept="application/json,.json"
            className="visually-hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void restore(f)
              e.target.value = ''
            }}
          />
        </label>
      </div>
      {message && (
        <p className="search-status" role="status">
          {message}
        </p>
      )}
    </div>
  )
}
