# Product

<!-- impeccable:product-schema 1 -->

Site public de **MecanoExpress** : www.mecanoexpress.ca. La fiche commune au client, qui couvre le site et le CRM, est `../PRODUCT.md`.

## Platform

web

## Users

Des **clients résidentiels et des clients business** (flottes, entreprises), qui comptent autant (confirmé le 2026-10-13). Ils sont dans la grande région de Montréal : toute l'île de Montréal, Laval, la Rive-Nord (Blainville, Terrebonne, Mirabel, Saint-Jérôme…) et la Rive-Sud (Brossard, Longueuil, Saint-Hubert, Boucherville…). Ils veulent faire entretenir leur véhicule chez eux ou au travail, sans aller au garage. Beaucoup arrivent en saison de pneus.

## Product Purpose

Obtenir une demande de service : formulaire, appel au 514-649-7372, ou réceptionniste IA. La demande arrive dans le CRM, à la section « Demandes ».

MecanoExpress est une compagnie de **mécanique mobile** qui fait à peu près tout. **Les pneus sont le service principal** : changement hiver/été, équilibrage, rotation, réparation de crevaison. Il y a aussi le changement d'huile, y compris pick-up, Sprinter et camion cube, et la mécanique générale.

## Positioning

On se déplace chez le client, et on est rapide et ponctuel. Tous les véhicules, de luxe comme réguliers.

## Operating Context

- Les pics de demandes sont à l'automne (pneus d'hiver) et au printemps (pneus d'été).
- Le site est la porte d'entrée. Tout le suivi se fait dans le CRM (`../crm`).
- Le dépôt est géré par nous (`infomecanoexpress-dev/mecanoexpress-website`). Le CRM est servi sous `/admin` grâce à une réécriture dans ce dépôt.
- Le fichier `public/mx-gestion-9f3k7.html` est une ancienne page interne, à retirer. Ce n'est pas une page publique à concevoir.

## Capabilities and Constraints

- Français (Québec) seulement.
- Pages : accueil, services, à propos, contact.
- Contact : 514-649-7372 · info.mecanoexpress@gmail.com.
- Il n'y a pas de prix publiés sur le site. Ne pas en ajouter sans confirmation.
- Le site est généré au build (pages statiques sur Vercel). Tout ce qui dépend de la date du jour (compte à rebours des pneus d'hiver, année du pied de page) se calcule dans le navigateur.

## Brand Commitments

- Nom : **MecanoExpress**, aussi écrit « Mecano Express ». Logo d'origine (orange et noir) : `../logo.png`, version web `public/logo-mecanoexpress-original.png`.
- Le ton est direct et simple, en québécois, et **on vouvoie le client** (« vos pneus », « chez vous ») : décision de l'utilisateur, 2026-12-02.
- **Direction visuelle décidée par l'utilisateur (2026-10-13) : « futuriste sobre ».** Base graphite foncé, un seul accent vif (l'orange du logo, #e0641c), typo géométrique nette (Sora), données en monospace (Azeret Mono : téléphone, dates, tailles de pneus comme 225/65R17), lignes fines, grilles discrètes, coins précis, icônes au trait. Lueur ou dégradé **seulement** sur le bouton d'action principal, texte graphite sur l'orange. Micro-animations rapides et utiles, qui respectent `prefers-reduced-motion`. Doit rester crédible pour une entreprise de mécanique.
- **À éviter :** néon partout, dégradés violet-bleu « style IA », effets glitch, polices sci-fi, fonds animés lourds, texte peu contrasté (tout doit se lire au soleil sur un téléphone).
- **Intensité :** le premier écran de l'accueil est « prononcé » (version 3 choisie le 2026-10-13). Le reste des pages garde un niveau plus calme, proche de la version 2.
- **Logo :** le logo d'origine est **orange et noir**. Sur le graphite, il est toujours posé sur une plaque claire, pour garder ses vraies couleurs. Le logo et le nom restent reconnaissables.
- **Photos :** seulement de vraies photos de l'entreprise. Aucune photo de banque d'images (Unsplash, Pexels…). Pour l'instant, il n'y en a aucune à fournir au site.

## Evidence on Hand

- Le site montre des avis Google de vrais clients (Wahib Semlali, Maryse Bergeron, Eric Bélanger), avec un lien vers la page d'avis Google.
- Il n'y a ni statistique, ni nombre de clients, ni certification. Ne pas en inventer.

## Product Principles

1. **Une demande en un geste.** Appeler ou remplir le formulaire doit être évident partout, surtout au téléphone.
2. **Les pneus en tête, la mécanique derrière.** Les pneus mènent, sans cacher qu'on fait presque toute la mécanique.
3. **Particuliers et entreprises, tous les deux.** Les entreprises doivent se reconnaître aussi, pas seulement les particuliers.
4. **On vient chez vous.** La mobilité est l'argument principal : elle se voit avant tout le reste.
