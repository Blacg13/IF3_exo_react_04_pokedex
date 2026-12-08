/**
 * Réaliser une application qui permet d'afficher la liste des Pokémons.
 * L'utilisateur peut filtrer les Pokémons par leur type via des boutons.
 * Les informations Pokémons sont : Nom, Description, Type, Stats, image (optionnel)
 *
 * Il faudra préparer un fichier JSON avec les données à utiliser (via un AI).
 * Pour les images utiliser celle du GitHub de la pokeapi : https://github.com/PokeAPI/sprites/tree/master/sprites/pokemon
 */

import { useMemo, useState } from 'react';
import './App.css';
import pokedex from './data/Pokemon-data.json';
import DisplayList from './components/displaylist/displaylist.jsx';
import Filter from './components/filter/filter.jsx';
import { ALL_TYPES, filterPokemon, getTypes, typeLabel } from './utils/pokemon.js';

const types = getTypes(pokedex);

function App() {
  const [selectedType, setSelectedType] = useState(ALL_TYPES);
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () => filterPokemon(pokedex, { type: selectedType, search }),
    [selectedType, search]
  );

  const countText =
    `${filtered.length} Pokémon affiché${filtered.length > 1 ? 's' : ''}` +
    (selectedType !== ALL_TYPES ? ` · type ${typeLabel(selectedType)}` : '');

  return (
    <div className="app">
      <header className="header">
        <h1>Pokédex</h1>
        <p>Les {pokedex.length} premiers Pokémon, à filtrer par type ou par nom.</p>
      </header>

      <main>
        <div className="controls">
          <div className="search">
            <label htmlFor="search">Rechercher un Pokémon</label>
            <input
              id="search"
              type="search"
              placeholder="ex. pikachu ou 25"
              aria-describedby="search-help"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoComplete="off"
            />
            <small id="search-help">Nom anglais ou numéro du Pokédex.</small>
          </div>
          <Filter
            types={types}
            selectedType={selectedType}
            onSelect={setSelectedType}
          />
        </div>

        <p className="count" role="status" aria-live="polite">
          {countText}
        </p>

        {filtered.length > 0 ? (
          <DisplayList pokemons={filtered} />
        ) : (
          <p className="empty">
            Aucun Pokémon ne correspond à cette recherche.
          </p>
        )}
      </main>

      <footer className="footer">
        Exercice React IF3 · Images et données :{' '}
        <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">
          PokéAPI
        </a>
      </footer>
    </div>
  );
}

export default App;
