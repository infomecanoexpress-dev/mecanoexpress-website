'use client'

import { useEffect, useState } from 'react'
import { lireGrandeur } from '@/lib/pneus.mjs'
import { annoncerTaille } from './evenements'

const DEPART = '225/65R17'

/** « Lire la grandeur de vos pneus » : chaque nombre expliqué, et le pneu 3D affiche la grandeur entrée. La dernière
    grandeur lisible est gardée dans le navigateur pour la prochaine visite. */
export function GuidePneus() {
  const [valeur, setValeur] = useState(DEPART)
  const [lignes, setLignes] = useState(() => lireGrandeur(DEPART).lignes)
  const [erreur, setErreur] = useState('')

  const decoder = (texte) => {
    setValeur(texte)
    const g = lireGrandeur(texte)
    if (!g) {
      setErreur('Format attendu : 225/65R17')
      return
    }
    setErreur('')
    setLignes(g.lignes)
    annoncerTaille(g.code)
    try {
      localStorage.setItem('me-size', texte)
    } catch {}
  }

  useEffect(() => {
    let gardee = null
    try {
      gardee = localStorage.getItem('me-size')
    } catch {}
    if (gardee) decoder(gardee)
    // Une seule fois, au chargement.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <label htmlFor="size" style={{ marginTop: 24 }}>
        Grandeur inscrite sur le pneu
        <input id="size" value={valeur} onChange={(e) => decoder(e.target.value)} autoComplete="off" spellCheck={false} />
      </label>
      <div className="err" id="err" role="status">
        {erreur}
      </div>
      <table>
        <tbody id="rows">
          {lignes.map(([nom, val]) => (
            <tr key={nom}>
              <td>{nom}</td>
              <td>{val}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="hint">Le pneu à l’écran affiche la grandeur que vous entrez.</p>
    </>
  )
}
