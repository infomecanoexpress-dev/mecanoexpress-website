// Lire la grandeur inscrite sur le flanc d'un pneu (ex. 225/65R17, P225/65R17, LT245/75R16) : ce que chaque
// nombre veut dire, pour le guide des pneus de l'accueil.

export const CONSTRUCTIONS = { R: 'Radiale', D: 'Diagonale', B: 'Ceinturée' }

/** La grandeur décodée, ou null si le texte n'en est pas une. */
export function lireGrandeur(texte) {
  const brut = String(texte ?? '').trim().toUpperCase().replace(/\s+/g, '')
  const m = brut.match(/^(?:P|LT)?(\d{3})\/(\d{2})([RDB])(\d{2})$/)
  if (!m) return null
  const largeur = Number(m[1])
  const ratio = Number(m[2])
  const construction = m[3]
  const jante = Number(m[4])
  const flanc = Math.round((largeur * ratio) / 100)
  const diametre = Math.round(2 * flanc + jante * 25.4)
  return {
    code: `${largeur}/${ratio}${construction}${jante}`,
    lignes: [
      ['Largeur du pneu', `${largeur} mm`],
      ['Hauteur du flanc', `${ratio} % (${flanc} mm)`],
      ['Construction', CONSTRUCTIONS[construction]],
      ['Diamètre de la jante', `${jante} po`],
      ['Diamètre total', `${diametre} mm (${(diametre / 25.4).toFixed(1)} po)`],
    ],
  }
}
