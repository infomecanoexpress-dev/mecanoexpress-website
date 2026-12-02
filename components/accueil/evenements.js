// Les liens entre les morceaux de l'accueil : la grandeur tapée dans le guide va au lettrage du pneu 3D, et le bouton
// « Demander une soumission flotte » choisit le service dans le formulaire.

export const EVENEMENT_TAILLE = 'mx:taille'
export const EVENEMENT_SERVICE = 'mx:service'

let derniereTaille = '225/65R17'
export const tailleActuelle = () => derniereTaille

export function annoncerTaille(code) {
  derniereTaille = code
  window.dispatchEvent(new CustomEvent(EVENEMENT_TAILLE, { detail: code }))
}

export function choisirService(service) {
  window.dispatchEvent(new CustomEvent(EVENEMENT_SERVICE, { detail: service }))
}
