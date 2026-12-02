'use client'

import { useEffect, useRef, useState } from 'react'
import { EVENEMENT_SERVICE } from './evenements'

export const SERVICES_RDV = ['Changement de pneus', 'Réparation de crevaison', 'Vidange d’huile', 'Mécanique générale', 'Flotte d’entreprise', 'Autre']
const FLOTTE = 'Flotte d’entreprise'
const VIDE = { nom: '', tel: '', adr: '', svc: '', msg: '' }
const OBLIGATOIRES = [['nom', 'f-nom'], ['tel', 'f-tel'], ['adr', 'f-adr'], ['svc', 'f-svc']]

/** Le formulaire de rendez-vous : il envoie à /api/contact, comme la page Contact, et la demande arrive dans le CRM
    (webhook n8n « intake », section Demandes). L'adresse est obligatoire : l'intake en a besoin pour planifier le
    déplacement. Le service choisi et les détails forment le message ; une flotte est un client business. */
export function FormulaireRdv() {
  const [champs, setChamps] = useState(VIDE)
  const [etat, setEtat] = useState(null) // null | 'manque' | 'envoi' | 'envoye' | 'erreur'
  const zone = useRef(null)

  useEffect(() => {
    const surService = (e) => setChamps((c) => ({ ...c, svc: e.detail }))
    window.addEventListener(EVENEMENT_SERVICE, surService)
    return () => window.removeEventListener(EVENEMENT_SERVICE, surService)
  }, [])

  const changer = (e) => setChamps((c) => ({ ...c, [e.target.name]: e.target.value }))

  async function envoyer(e) {
    e.preventDefault()
    const manque = OBLIGATOIRES.find(([nom]) => !champs[nom].trim())
    if (manque) {
      setEtat('manque')
      document.getElementById(manque[1])?.focus()
      return
    }
    setEtat('envoi')
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: champs.nom.trim(),
          phone: champs.tel.trim(),
          address: champs.adr.trim(),
          client_type: champs.svc === FLOTTE ? 'business' : 'residentiel',
          message: [`Service souhaité : ${champs.svc}`, champs.msg.trim()].filter(Boolean).join('\n'),
        }),
      })
      if (!r.ok) throw new Error(String(r.status))
      setEtat('envoye')
      setChamps(VIDE)
    } catch {
      setEtat('erreur')
    }
  }

  // Le message de résultat reste visible après l'envoi (il peut être sous le bas de l'écran au téléphone).
  useEffect(() => {
    if (etat !== 'envoye' && etat !== 'erreur') return
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    zone.current?.scrollIntoView({ block: 'nearest', behavior: reduit ? 'auto' : 'smooth' })
  }, [etat])

  const tel = <a href="tel:+15146497372">514 649-7372</a>
  return (
    <form id="form" noValidate onSubmit={envoyer}>
      <label>Nom <span className="req">*</span><input id="f-nom" name="nom" value={champs.nom} onChange={changer} required autoComplete="name" /></label>
      <label>Téléphone <span className="req">*</span><input id="f-tel" name="tel" value={champs.tel} onChange={changer} type="tel" required autoComplete="tel" /></label>
      <label className="full">Adresse ou secteur <span className="req">*</span><input id="f-adr" name="adr" value={champs.adr} onChange={changer} required autoComplete="street-address" /></label>
      <label className="full">
        Service <span className="req">*</span>
        <select id="f-svc" name="svc" value={champs.svc} onChange={changer} required>
          <option value="">Choisissez…</option>
          {SERVICES_RDV.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className="full">Véhicule et détails<textarea id="f-msg" name="msg" value={champs.msg} onChange={changer} /></label>
      <div ref={zone} className={`ok${etat === 'erreur' || etat === 'manque' ? ' ok-erreur' : ''}`} id="ok" role={etat === 'erreur' || etat === 'manque' ? 'alert' : 'status'}>
        {etat === 'manque' && 'Il manque un champ obligatoire : nom, téléphone, adresse ou service.'}
        {etat === 'envoye' && <>Demande envoyée. Un technicien vous rappelle rapidement au numéro indiqué. C’est urgent ? Appelez le {tel}.</>}
        {etat === 'erreur' && <>La demande n’a pas pu partir. Réessayez, ou appelez-nous au {tel}.</>}
      </div>
      <div className="full">
        <button className="btn main" type="submit" disabled={etat === 'envoi'}>
          {etat === 'envoi' ? 'Envoi en cours…' : 'Envoyer la demande'}
        </button>
      </div>
    </form>
  )
}
