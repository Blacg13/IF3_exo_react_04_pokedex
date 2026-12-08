# Pokédex

Exercice React (cours IF3) : afficher la liste des Pokémon et les filtrer par type.

**Démo : https://blacg13.github.io/if3_exo_react_04_pokedex/**

![Aperçu sur ordinateur](docs/apercu-ordinateur.png)

## Fonctionnalités

- Les 500 premiers Pokémon, avec image, numéro, types, statistiques et description.
- Filtre par type avec des boutons (le type choisi est mis en évidence), et un bouton **Tous** pour revenir à la liste complète.
- Recherche par nom (anglais) ou par numéro, combinable avec le filtre.
- Compteur de résultats et message quand rien ne correspond.
- Types et statistiques affichés en français.
- Mise en page adaptée au mobile, navigable au clavier, contrastes suffisants.

<img width="1280" height="900" alt="apercu-ordinateur" src="https://github.com/user-attachments/assets/e3079d8d-0891-4cfc-9efe-587b9dcf61a4" />
<img width="780" height="1688" alt="apercu-mobile" src="https://github.com/user-attachments/assets/e9f2d7f2-6a44-4784-8c83-9c93b37cf1e0" />


## Lancer le projet

Il faut [Node.js](https://nodejs.org/) (version 20 ou plus).

```bash
npm install      # installe les dépendances
npm run dev      # lance l'appli sur http://localhost:5173
npm test         # lance les tests (filtres, recherche, mise en forme)
npm run lint     # vérifie le code avec ESLint
npm run build    # prépare la version en ligne dans le dossier dist/
```

## Organisation du code

```
src/
├── App.jsx                       état (type choisi, recherche) et mise en page
├── components/
│   ├── filter/                   boutons de filtre par type
│   ├── displaylist/              grille de cartes
│   └── pokemoncard/              fiche d'un Pokémon
├── utils/pokemon.js              filtres, traductions, mise en forme (+ tests)
├── styles/types.css              couleur de chaque type
└── data/Pokemon-data.json        données (générées depuis la PokéAPI)
```

## Mise en ligne

À chaque modification de la branche `main`, GitHub Actions construit l'appli et la publie sur GitHub Pages (voir `.github/workflows/deploy.yml`).

## Crédits

Données et images : [PokéAPI](https://pokeapi.co/). Les descriptions restent en anglais, comme dans les données d'origine.
