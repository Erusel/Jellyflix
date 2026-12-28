# Journal des modifications

## 1.2.0 (2026-12-28)

Les pages qui restaient dans le style de Jellyfin passent au thème. Pour en profiter pleinement, mettez aussi à jour Jellyflix Core (1.3.0) et Jellyflix Interface (1.1.0).

### Nouveau

- **Pages de réglages** (`pages/settings.css`) : Profil, Affichage, Accueil, Lecture, Sous-titres, Contrôles, Connexion rapide. Chaque section devient une carte, les champs sont arrondis avec un contour rouge au focus, les cases à cocher deviennent des interrupteurs, et les listes de la page Affichage (MUI) suivent le même style.
- **Profil** : grande photo carrée (« Modifier » au survol), nom en grand, boutons blancs, mot de passe dans sa propre carte.
- **Pages hors connexion** (`pages/login.css` refait) : « Qui regarde ? » sans le titre en double, boutons discrets à contour (« Connexion manuelle », « Connexion rapide », « Mot de passe oublié »), connexion manuelle et mot de passe oublié dans un encadré noir avec bouton rouge, choix du serveur.
- **Recherche** (`pages/search.css`) : suggestions en pastilles alignées à gauche, au lieu d'une colonne de liens bleus centrés.
- Barre du haut de Jellyfin 12 sur les pages de connexion : l'icône Jellyfin devient le logo texte.

### Changements

- Avatar et menu du compte déplacés de `modern.css` vers `navbar.css` : le même en Legacy et en Modern.
- Le titre « Paramètres » et le menu de la barre native ne s'affichent plus sur les pages de réglages (`body.nf-app`, `body.nf-settings`).
- Pages hors connexion : plus de liens ni d'icônes de la barre Jellyflix (`body.nf-standalone`).
- Styles du bouton ⚙ et de son panneau retirés : ils sont remplacés par la page Réglages de Jellyflix Core.

## 1.1.0 (2026-12-28)

Nettoyage en profondeur. Hormis l'écran des profils (corrigé) et quelques gris unifiés, l'affichage ne change pas.

### Nettoyage

- **101 `!important` inutiles retirés** (sur 179). Chaque retrait a été vérifié sur le serveur de démo officiel de Jellyfin (12.4) : les styles calculés de chaque élément ont été comparés avec et sans, en thèmes sombre et clair, sur ordinateur et mobile, et au survol, sans aucune différence. Les 78 restants sont soit nécessaires (sélecteur Jellyfin plus spécifique, style inline, autre `!important`), soit appliqués à des éléments absents de la démo (éléments des scripts Jellyflix, curseurs du lecteur, écran de chargement) : ceux-là sont gardés par prudence.
- **Sélecteurs morts supprimés.** Ils n'existent ni dans Jellyfin 10.11 ni dans 12.4 : `.btnResume`, `.btnTrailer`, `.homeSectionTitle`, `.itemName-primary`, `.tagsGroup`, `.unplayedIndicator`, `.alphaPickerButton.selected`, `.videoOsdPage` (c'est un id), `.videoOsdBottom .btnPlay`, `.loginPage` (c'est un id), ainsi que le doublon `#videoOsdPage.page`.
- **Palette de gris** : les nuances écrites en dur sont remplacées par des variables (`--nf-border`, `--nf-border-subtle`, `--nf-border-strong`, `--nf-input-bg`, `--nf-placeholder`, `--nf-text-*`). Les nuances presque identiques sont fusionnées, ce qui donne des écarts à peine perceptibles.
- Boutons ronds de la page de détails : un seul sélecteur (« tous les boutons sauf Lecture »), qui couvre aussi les boutons d'annulation d'enregistrement et de choix de version.

### Corrections

- Écran « Qui regarde ? » : le style des profils ciblait `.userCard`, une classe qui n'existe pas dans Jellyfin, et ne s'appliquait donc jamais. Il cible maintenant les vraies cartes (`#divUsers .card`) : taille, bordure blanche au survol, nom en gris.

## 1.0.0 (2026-12-28)

Le thème, jusque-là un seul gros fichier à coller dans Jellyfin, est réorganisé en modules (`src/`) assemblés dans `dist/`. Il s'installe désormais en une ligne (voir README).

### Nettoyage

- Les sections ajoutées au fil du temps (« V2 », « V3 », « correctifs ») sont fusionnées dans des fichiers par composant et par page.
- Les règles en double sont fusionnées ; l'ancien dégradé `.detailPageWrapperContainer::before`, désactivé plus loin, est supprimé.
- Les couleurs, polices, marges et textes sont des variables (`src/base/variables.css`), qu'on peut modifier sous l'`@import`.

### Corrections

- Page de détails : le bouton Lecture est blanc, comme prévu. La règle des boutons secondaires (`.detailButton`) le rendait gris.
- Sous-onglets : l'onglet actif est écrit en blanc (il restait gris).
- Boutons ronds de la page de détails : `.btnPlayTrailer` (la vraie classe du bouton bande-annonce ; `.btnTrailer` n'existe pas), `.btnReplay` et `.btnInstantMix` ont le même style que les autres.
- La graisse 800 de la police Inter est chargée (des titres l'utilisaient sans qu'elle soit chargée).
- Sans les scripts Jellyflix, le thème reste utilisable : la recherche et le bouton Accueil natifs ne sont plus masqués, et la vidéo n'est plus recouverte de gris.

### Ajouts

- Barres de défilement assorties sous Firefox.
- Pas d'animation d'apparition des pages quand le système demande de réduire les animations.
