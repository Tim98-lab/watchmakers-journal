import { useState } from 'react'
import type { MuseumImage } from '../../types/content'
import { publicUrl } from './links'
import './editorial.css'

/**
 * Photographie sous licence libre, toujours accompagnée de son auteur, de sa licence
 * et d'un lien vers la page d'origine (conditions des licences Creative Commons).
 */
export function LicensedImage({ image }: { image: MuseumImage }) {
  const [failed, setFailed] = useState(false)
  // Les licences CC BY demandent de signaler toute modification (ici, le redimensionnement).
  const modifiedNotice = /CC BY/i.test(image.license)
  return (
    <figure className="licensed">
      {failed ? (
        <p className="licensed__offline">Image non disponible hors connexion tant qu’elle n’a pas été consultée une première fois.</p>
      ) : (
        <img src={publicUrl(image.path)} alt={image.caption} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      )}
      <figcaption>
        <span className="licensed__caption">{image.caption}</span>
        <span className="licensed__credit">
          {image.author} ·{' '}
          {image.licenseUrl ? (
            <a href={image.licenseUrl} target="_blank" rel="noreferrer">
              {image.license}
            </a>
          ) : (
            image.license
          )}{' '}
          ·{' '}
          <a href={image.sourcePage} target="_blank" rel="noreferrer">
            Wikimedia Commons
          </a>
          {modifiedNotice && ' · image redimensionnée'}
        </span>
      </figcaption>
    </figure>
  )
}
