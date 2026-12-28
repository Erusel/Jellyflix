# Jellyflix

Thème inspiré de Netflix pour le client web de **Jellyfin 10.11 et 12.x** : fond sombre, accent rouge, affiches qui s'agrandissent au survol, page de détails façon « fiche », écran « Qui regarde ? », lecteur épuré.

> Projet indépendant, sans lien avec Netflix.

## Installation

Dans Jellyfin : **Tableau de bord → Général → CSS personnalisé**, collez cette ligne :

```css
@import url("https://cdn.jsdelivr.net/gh/Erusel/Jellyflix@main/dist/jellyflix.min.css");
```

Enregistrez, puis rechargez la page (Ctrl + F5).

- **Version figée** (ne change plus) : remplacez `@main` par un numéro de version, par exemple `@v1.2.0`.
- **Pour un seul utilisateur** plutôt que tout le serveur : **Réglages → Affichage → CSS personnalisé**.
- **Mode d'affichage conseillé** : Desktop (Legacy) (Réglages → Affichage). Le mode « Modern » est pris en charge au mieux.

## Plugins Jellyflix

Le thème habille Jellyfin tout seul. Pour aller plus loin (bandeau d'accueil avec bandes-annonces, Top 10, fiche en fenêtre, nouvelle barre de navigation, lecteur, intro animée, planning des séances…), installez les plugins Jellyflix depuis le catalogue :

*Tableau de bord → Extensions → Dépôts* → ajouter

```
https://raw.githubusercontent.com/Erusel/Jellyflix-Repository/main/manifest.json
```

puis installer **Jellyflix Core** et les modules voulus. La liste complète est sur [Jellyflix-Repository](https://github.com/Erusel/Jellyflix-Repository).

## Personnaliser

Les couleurs, polices, marges et textes sont des variables CSS. Redéclarez celles que vous voulez changer **sous** l'`@import` :

```css
@import url("https://cdn.jsdelivr.net/gh/Erusel/Jellyflix@main/dist/jellyflix.min.css");

:root {
  --nf-red: #1db954;      /* couleur d'accent */
  --nf-brand: "MONFLIX";  /* texte du logo */
}
```

| Variable | Défaut | Rôle |
| --- | --- | --- |
| `--nf-red` | `#e50914` | accent : logo, progression, onglet actif… |
| `--nf-bg` et `--nf-bg-rgb` | `#141414` et `20, 20, 20` | fond (changez les deux ensemble) |
| `--nf-surface`, `--nf-surface-2` | `#181818`, `#2f2f2f` | cartes, fenêtres, survols |
| `--nf-input-bg`, `--nf-placeholder` | `#333`, `#222` | champs de saisie, fond des images pas encore chargées |
| `--nf-border`, `--nf-border-subtle`, `--nf-border-strong` | `#333`, `#222`, `#444` | bordures des menus, séparateurs, contours de champs |
| `--nf-text`, `--nf-text-soft`, `--nf-text-dim`, `--nf-text-muted` | `#fff`, `#e5e5e5`, `#b3b3b3`, `#808080` | textes, du plus clair au plus discret |
| `--nf-font`, `--nf-font-display` | Inter, Bebas Neue | polices du texte et du logo |
| `--nf-brand` | `"JELLYFLIX"` | texte du logo |
| `--nf-profiles-title` | `"Qui regarde ?"` | titre de l'écran des profils |
| `--nf-gutter` | `3.3%` | marges gauche et droite des pages |
| `--nf-radius` | `4px` | arrondi des cartes et des boutons |
| `--nf-logo-shift` | `0.22em` | alignement vertical du logo (plus grand = plus bas) |

Toutes les variables sont dans [`src/base/variables.css`](src/base/variables.css).

## Mises à jour

Avec `@main`, Jellyfin reçoit la dernière version poussée sur la branche `main`. Après chaque push, le workflow GitHub vide le cache de jsDelivr ; si une modification n'apparaît pas, ouvrez
<https://purge.jsdelivr.net/gh/Erusel/Jellyflix@main/dist/jellyflix.min.css>
puis rechargez Jellyfin avec Ctrl + F5.

## Structure

```text
src/
├── jellyflix.css          point d'entrée : liste ordonnée des modules
├── base/
│   ├── variables.css      couleurs, polices, tailles, textes
│   └── global.css         fond, typographie, focus, apparition des pages, barres de défilement
├── components/            éléments natifs de Jellyfin
│   ├── header.css         barre du haut, onglets, avatar
│   ├── branding.css       logo texte, écran de chargement
│   ├── drawer.css         menu latéral
│   ├── cards.css          affiches, survol, progression, badges
│   ├── buttons.css        boutons principal et secondaires
│   ├── forms.css          champs, listes déroulantes, cases, recherche
│   ├── lists.css          listes (épisodes…), flèches des rangées
│   └── dialogs.css        fenêtres et menus contextuels
├── pages/
│   ├── login.css          « Qui regarde ? », connexion, mot de passe oublié, choix du serveur
│   ├── details.css        page de détails
│   ├── library.css        bibliothèques, lettres, barre d'outils, taille des affiches
│   ├── player.css         lecteur vidéo, sous-titres
│   ├── settings.css       pages de réglages : cartes, champs, interrupteurs, profil
│   └── search.css         recherche : suggestions
└── addons/                éléments créés par les scripts Jellyflix
    ├── navbar.css         barre Jellyflix : logo, liens, recherche, avatar et menu du compte
    ├── browse.css         pages Films / Séries : rangées, grille
    ├── modern.css         mode d'affichage Modern
    ├── plus.css           « Surprends-moi », pastilles qualité
    ├── home.css           bandeau d'accueil et Top 10 (mobile)
    ├── modal.css          fiche en fenêtre (mobile)
    └── notifications.css  cloche et notifications (mobile)
dist/
├── jellyflix.css          tout le thème en un fichier lisible
└── jellyflix.min.css      la même chose minifiée : c'est le fichier à importer
```

Les fichiers de `addons/` stylent les éléments ajoutés par les [plugins Jellyflix](https://github.com/Erusel/Jellyflix-Repository). Sans ces plugins, leurs règles ne s'appliquent à rien et le thème fonctionne seul.

## Développer

Il faut [Node.js](https://nodejs.org) 18 ou plus récent (20+ pour `watch`). Il n'y a aucune dépendance à installer.

```sh
npm run build   # assemble src/ dans dist/
npm run watch   # reconstruit à chaque modification de src/
npm run check   # vérifie que dist/ est à jour (lancé par la CI)
```

1. Modifiez les fichiers de `src/`.
2. Lancez `npm run build`.
3. Commitez `src/` **et** `dist/`, puis poussez.

Pour essayer une modification sans la publier, collez le contenu de `dist/jellyflix.css` directement dans le champ CSS personnalisé de Jellyfin.

Conventions :

- tout ce qui appartient au thème (variables, classes, ids) commence par `nf-` ;
- pas de couleur en dur hors blanc, noir et voiles transparents : utilisez les variables ;
- `!important` uniquement quand il est nécessaire (sélecteur Jellyfin plus spécifique, style inline, ou autre `!important`). Ceux du thème ont été vérifiés un par un sur un vrai serveur ;
- les adaptations mobile et tactile sont à la fin du fichier du composant concerné.

### Classes posées par les scripts

Le CSS réagit à ces classes ; elles sont la base de la future version en plugin.

| Classe ou attribut | Élément | Signification |
| --- | --- | --- |
| `nf-scrolled` | `body` | la page a défilé : la barre du haut devient opaque |
| `nf-app` | `body` | page de l'utilisateur (hors connexion, lecteur et administration) : la barre Jellyflix y est affichée |
| `nf-standalone` | `body` | page hors connexion (« Qui regarde ? », mot de passe oublié…) : seul le logo reste |
| `nf-settings` | `body` | page de réglages (posée par Jellyflix Core) |
| `nf-own-user` | `html` | l'avatar Jellyflix remplace le bouton du compte de Jellyfin |
| `nf-lock` | `html` | une fenêtre plein écran est ouverte : la page derrière ne défile plus |
| `nf-browse` | `body` | page de navigation : la barre Jellyflix remplace le titre et les onglets natifs |
| `nf-home`, `nf-library` | `body` | accueil, page d'une bibliothèque |
| `nf-video` | `body` | lecteur vidéo ouvert |
| `nf-lib-on` | `body` | page Films/Séries Jellyflix affichée à la place de la page native |
| `nf-mhome-on` | `body` | accueil Jellyflix affiché en mode Modern |
| `nf-modern`, `nf-modern-nav`, `nf-native-bar` | `html` | mode Modern détecté, barre Jellyflix active, barre native conservée |
| `nf-motion` | `html` | animations de la barre activées |
| `data-nf-density="compact"` ou `"large"` | `html` | taille des affiches |
| `--nf-sub` | variable CSS | échelle des sous-titres (1 = taille normale) |

## Licence

[MIT](LICENSE)
