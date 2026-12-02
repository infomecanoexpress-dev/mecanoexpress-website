'use client'

import { useEffect, useState } from 'react'

/** Au cellulaire : « Appeler » et « Prendre RDV » toujours à portée de pouce, comme sur le reste du site. La barre
    attend que les boutons du premier écran soient passés (une seule paire d'actions à la fois), et elle s'efface
    quand le formulaire de rendez-vous est à l'écran. */
export function BarreAppel() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const premiers = document.querySelector('.mx-hero .ctas')
    const formulaire = document.getElementById('form')
    if (!premiers || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const vus = new Map()
    const obs = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => vus.set(e.target, e.isIntersecting))
      setVisible(![...vus.values()].some(Boolean))
    })
    obs.observe(premiers)
    if (formulaire) obs.observe(formulaire)
    return () => obs.disconnect()
  }, [])

  return (
    <div className={`barre-appel${visible ? ' visible' : ''}`} aria-hidden={!visible}>
      <a className="btn" href="tel:+15146497372" tabIndex={visible ? 0 : -1}>Appeler</a>
      <a className="btn main" href="#contact" tabIndex={visible ? 0 : -1}>Prendre RDV</a>
    </div>
  )
}
