import PokemonCard from '../pokemoncard/pokemoncard.jsx';
import style from './displaylist.module.css';

/** Grille de cartes Pokémon. */
function DisplayList({ pokemons }) {
  return (
    <ul className={style.list}>
      {pokemons.map((pokemon) => (
        <li key={pokemon.id}>
          <PokemonCard pokemon={pokemon} />
        </li>
      ))}
    </ul>
  );
}

export default DisplayList;
