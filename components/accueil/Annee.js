'use client'

import { useEffect, useState } from 'react'

/** L'année du pied de page, calculée dans le navigateur : la page est générée au build. */
export function Annee() {
  const [annee, setAnnee] = useState(2026)
  useEffect(() => setAnnee(new Date().getFullYear()), [])
  return annee
}
