'use client'

import { useEffect, useRef } from 'react'
import { EVENEMENT_TAILLE, tailleActuelle } from './evenements'

/** Le canevas fixe de la roue 3D, le voile à gauche et les étiquettes de la vue éclatée. Three.js se charge une fois
    le texte affiché (à l'inactivité du navigateur) ; sans WebGL, le canevas et les étiquettes restent cachés et la page
    se lit sur le fond noir. */
export function Roue({ police }) {
  const canevas = useRef(null)
  const etiquettes = useRef(null)

  useEffect(() => {
    let annule = false
    let roue = null
    const surTaille = (e) => roue?.setTaille(e.detail)
    window.addEventListener(EVENEMENT_TAILLE, surTaille)
    const demarrer = () =>
      import('./roue-scene').then(({ monterRoue }) => {
        if (annule || !canevas.current) return
        roue = monterRoue(canevas.current, {
          sections: Array.from(document.querySelectorAll('.mx [data-k]')),
          etiquettes: Array.from(etiquettes.current?.children ?? []),
          police,
          taille: tailleActuelle(),
        })
        if (!roue) {
          // Sans WebGL : pas d'étiquettes, et au cellulaire le texte remonte (la place gardée pour la roue est rendue).
          if (etiquettes.current) etiquettes.current.style.display = 'none'
          document.querySelector('.mx')?.classList.add('sans-3d')
        }
      })
    const attente = 'requestIdleCallback' in window ? requestIdleCallback(demarrer, { timeout: 1500 }) : setTimeout(demarrer, 200)
    return () => {
      annule = true
      if ('cancelIdleCallback' in window) cancelIdleCallback(attente)
      clearTimeout(attente)
      window.removeEventListener(EVENEMENT_TAILLE, surTaille)
      roue?.detruire()
    }
  }, [police])

  return (
    <>
      <canvas id="gl" ref={canevas} aria-hidden="true" />
      <div className="scrim" />
      <div id="tags" ref={etiquettes} aria-hidden="true">
        <div className="tag"><b>Pneu</b><span>Changement hiver et été, rotation, crevaison</span><i /></div>
        <div className="tag"><b>Jante</b><span>Balancement</span><i /></div>
        <div className="tag"><b>Mécanique</b><span>Mécanique générale et vidange d’huile</span><i /></div>
      </div>
    </>
  )
}
