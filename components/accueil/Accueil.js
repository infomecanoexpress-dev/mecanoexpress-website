import Image from 'next/image'
import Link from 'next/link'
import { Inter, Saira } from 'next/font/google'
import { Annee } from './Annee'
import { BarreAppel } from './BarreAppel'
import { BoutonFlotte } from './BoutonFlotte'
import { FormulaireRdv } from './FormulaireRdv'
import { GuidePneus } from './GuidePneus'
import { Roue } from './Roue'
import './accueil.css'

// Saira italique (le lettrage du logo) et Inter, servies par le site (sans requête vers Google).
const saira = Saira({ subsets: ['latin', 'latin-ext'], weight: ['600', '700', '800'], style: ['normal', 'italic'], display: 'swap', variable: '--mx-saira' })
const inter = Inter({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], display: 'swap', variable: '--mx-inter' })

const SERVICES = [
  ['Changement de pneus', 'Pneus d’hiver et d’été, avec balancement et rotation.'],
  ['Réparation de crevaison', 'Sur place, là où se trouve le véhicule.'],
  ['Vidange d’huile', 'Autos, pickups, Sprinter et camions cube.'],
  ['Mécanique générale', 'Pour les particuliers et les flottes d’entreprise.'],
  ['Tous les véhicules', 'Des voitures de luxe aux modèles courants.'],
  ['Service aux flottes', 'Plusieurs véhicules entretenus à votre entreprise.'],
]
const ZONES = [
  ['Montréal', 'Westmount, Outremont, Verdun, Rosemont, Villeray, Plateau, NDG, LaSalle'],
  ['Laval', 'Chomedey, Fabreville, Vimont, Sainte-Rose, Pont-Viau, Laval-des-Rapides'],
  ['Rive-Nord', 'Blainville, Terrebonne, Mirabel, Saint-Jérôme, Boisbriand, Rosemère'],
  ['Rive-Sud', 'Brossard, Longueuil, Saint-Hubert, Boucherville, La Prairie, Candiac'],
]
const SOCIAUX = [
  ['Facebook', 'https://www.facebook.com/profile.php?id=61588603790373'],
  ['Instagram', 'https://www.instagram.com/mecanoexpress_'],
  ['TikTok', 'https://www.tiktok.com/@mecanoexpress_'],
]
const AVIS_GOOGLE = 'https://g.page/r/CdvmX_7mbx1qEAE/review'

// Le logo d'origine (orange et noir) sur une plaque claire : ses vraies couleurs restent lisibles sur le noir.
function Logo({ hauteur, priority = false }) {
  return (
    <span className="plaque">
      <Image src="/logo-mecanoexpress-original.png" alt="Mecano Express" width={720} height={181} style={{ height: hauteur, width: 'auto' }} priority={priority} />
    </span>
  )
}

const Sociaux = ({ separateur }) =>
  SOCIAUX.map(([nom, url], i) => (
    <span key={nom}>
      {i ? separateur(i) : null}
      <a href={url} target="_blank" rel="noopener noreferrer">{nom}</a>
    </span>
  ))

/** L'accueil : une roue 3D en studio, démontée en faisant défiler (chaque section marquée data-k est une étape de la
    caméra : il en faut 8, dans cet ordre). Texte à gauche sur le noir ; panneaux seulement au cellulaire. */
export function Accueil() {
  return (
    <div className={`mx ${saira.variable} ${inter.variable}`}>
      <Roue police={saira.style.fontFamily} />
      <header>
        <div className="alert">
          <span className="alert-long">Pneus d’hiver obligatoires du <b>1er décembre au 15 mars</b>. On se déplace chez vous.</span>
          {/* Au cellulaire, sur une seule ligne : l'en-tête reste collé en haut, il doit prendre peu de place. */}
          <span className="alert-court">Pneus d’hiver obligatoires · <b>1er déc. au 15 mars</b></span>
        </div>
        <div className="wrap nav">
          <a className="logo" href="#accueil" aria-label="Mecano Express, haut de la page"><Logo hauteur="40px" priority /></a>
          <nav aria-label="Principal"><a href="#services">Services</a><a href="#flottes">Flottes</a><a href="#secteurs">Secteurs</a><a href="#guide">Guide des pneus</a><a href="#avis">Avis</a></nav>
          <a className="tel" href="tel:+15146497372">514 649-7372</a>
          <a className="btn main" href="#contact">Prendre RDV</a>
        </div>
      </header>

      <main>
        <section id="accueil" className="sec mx-hero" data-k=""><div className="wrap"><div className="blk">
          <div className="rule" />
          <h1>Vos pneus changés chez vous, pas au garage.</h1>
          <p className="lead">Mecano Express est un service mobile de pneus et de mécanique. On se déplace à votre domicile ou à votre lieu de travail, partout dans le Grand Montréal.</p>
          <div className="ctas"><a className="btn main" href="#contact">Prendre rendez-vous</a><a className="btn" href="tel:+15146497372">Appeler le 514 649-7372</a></div>
          <ul className="facts"><li>À domicile ou au travail</li><li>Particuliers et flottes</li><li>Montréal, Laval, Rive-Nord, Rive-Sud</li></ul>
        </div></div></section>

        <section id="services" className="sec" data-k=""><div className="wrap"><div className="blk">
          <div className="rule" />
          <h2>Nos services</h2>
          <p className="lead">Tous les véhicules, des voitures de luxe aux modèles courants.</p>
          <ul className="list" id="svc">
            {SERVICES.map(([titre, texte]) => <li key={titre}><h3>{titre}</h3><p>{texte}</p></li>)}
          </ul>
        </div></div></section>

        <section id="etapes" className="sec" data-k=""><div className="wrap"><div className="blk">
          <div className="rule" />
          <h2>Comment ça fonctionne</h2>
          <ol className="steps">
            <li><h3>Vous réservez</h3><p>Par téléphone ou avec le formulaire, en nous indiquant votre adresse et votre véhicule.</p></li>
            <li><h3>On se déplace</h3><p>À votre domicile ou à votre lieu de travail, avec tout l’équipement nécessaire.</p></li>
            <li><h3>Le travail se fait sur place</h3><p>Pendant ce temps, vous continuez votre journée.</p></li>
          </ol>
        </div></div></section>

        <section id="flottes" className="sec" data-k=""><div className="wrap"><div className="blk">
          <div className="rule" />
          <h2>Service aux flottes d’entreprise</h2>
          <p className="lead">Nous nous déplaçons à votre entreprise et nous occupons de plusieurs véhicules sur place, sans immobiliser vos chauffeurs au garage.</p>
          <ul className="ticks">
            <li>Autos, pickups, Sprinter et camions cube</li>
            <li>Changement de pneus, vidange d’huile et mécanique générale</li>
            <li>Plusieurs véhicules dans la même visite</li>
          </ul>
          <div className="ctas"><BoutonFlotte /></div>
        </div></div></section>

        <section id="secteurs" className="sec" data-k=""><div className="wrap"><div className="blk">
          <div className="rule" />
          <h2>Secteurs desservis</h2>
          <p className="lead">Votre secteur n’est pas dans la liste? Contactez-nous, d’autres secteurs peuvent être desservis.</p>
          <div className="zones" id="zones">
            {ZONES.map(([nom, villes]) => <div className="zone" key={nom}><h3>{nom}</h3><p>{villes}</p></div>)}
          </div>
        </div></div></section>

        <section id="guide" className="sec" data-k=""><div className="wrap"><div className="blk">
          <div className="rule" />
          <h2>Lire la grandeur de vos pneus</h2>
          <p className="lead">Le code est inscrit sur le flanc du pneu. Entrez le vôtre pour savoir ce qu’il signifie.</p>
          <GuidePneus />
        </div></div></section>

        <section id="avis" className="sec" data-k=""><div className="wrap"><div className="blk">
          <div className="rule" />
          <h2>Avis de nos clients</h2>
          <div className="q">
            <div className="stars" aria-hidden="true">★★★★★</div>
            <blockquote>« Service absolument incroyable. Ils ont fait plusieurs véhicules pour les changements de pneus durant la tempête au début de l’hiver. Ils sont même venus à minuit pour terminer le dernier véhicule. Une équipe ultra professionnelle avec des équipements de qualité. Je recommande à 100 % et ils feront définitivement les pneus de nos véhicules pour très longtemps. »</blockquote>
            <cite>Wahib Semlali, avis Google</cite>
          </div>
          <div className="q"><div className="stars" aria-hidden="true">★★★★★</div><blockquote>« Service impeccable, aucun problème, rapide et efficace. »</blockquote><cite>Maryse Bergeron, avis Google</cite></div>
          <div className="q"><div className="stars" aria-hidden="true">★★★★★</div><blockquote>« Très bon service, très fiable, très poli. »</blockquote><cite>Eric Bélanger, avis Google</cite></div>
          <div className="ctas"><a className="btn" href={AVIS_GOOGLE} target="_blank" rel="noopener noreferrer">Voir tous nos avis sur Google ↗</a></div>
        </div></div></section>

        <section id="contact" className="sec" data-k=""><div className="wrap"><div className="blk">
          <div className="rule" />
          <h2>Prendre rendez-vous</h2>
          <p className="lead">Indiquez-nous où vous êtes et ce dont votre véhicule a besoin. Nous vous rappelons pour confirmer l’heure.</p>
          <FormulaireRdv />
          <div className="direct">
            <a href="tel:+15146497372"><small>Téléphone</small><strong>514 649-7372</strong></a>
            <a href="mailto:info.mecanoexpress@gmail.com"><small>Courriel</small><strong>info.mecanoexpress@gmail.com</strong></a>
            <p className="note sociaux">
              <Sociaux separateur={() => null} />
            </p>
          </div>
        </div></div></section>
      </main>

      <footer><div className="wrap">
        <Logo hauteur="30px" />
        <span>Service mobile de pneus et de mécanique · Grand Montréal</span>
        <nav aria-label="Pages du site" className="pied-liens">
          <Link href="/services">Services</Link> · <Link href="/about">À propos</Link> · <Link href="/contact">Contact</Link>
        </nav>
        <span className="pied-liens"><Sociaux separateur={() => ' · '} /></span>
        <span>© <Annee /> Mecano Express</span>
      </div></footer>
      <BarreAppel />
    </div>
  )
}
