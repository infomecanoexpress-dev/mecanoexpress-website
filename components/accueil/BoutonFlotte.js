'use client'

import { choisirService } from './evenements'

/** « Demander une soumission flotte » : descend au formulaire avec le service « Flotte d'entreprise » déjà choisi. */
export function BoutonFlotte() {
  return (
    <a className="btn main" href="#contact" onClick={() => choisirService('Flotte d’entreprise')}>
      Demander une soumission flotte
    </a>
  )
}
