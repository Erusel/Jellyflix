# Journal des modifications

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
