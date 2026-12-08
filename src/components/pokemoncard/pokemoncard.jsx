import {
  MAX_STAT,
  STAT_LABELS,
  cleanDescription,
  formatName,
  formatNumber,
  typeLabel,
} from '../../utils/pokemon.js';
import style from './pokemoncard.module.css';

/** Fiche d'un Pokémon : image, numéro, nom, types, stats et description. */
function PokemonCard({ pokemon }) {
  const name = formatName(pokemon.name);
  const mainType = pokemon.types[0];

  return (
    <article className={`${style.card} type-${mainType}`}>
      <div className={style.top}>
        <img
          className={style.image}
          src={pokemon.image}
          alt={name}
          width="96"
          height="96"
          loading="lazy"
        />
        <div>
          <p className={style.number}>{formatNumber(pokemon.id)}</p>
          <h2 className={style.name}>{name}</h2>
          <ul className={style.types} aria-label="Types">
            {pokemon.types.map((type) => (
              <li key={type} className={`${style.type} type-${type}`}>
                {typeLabel(type)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dl className={style.stats}>
        {Object.entries(STAT_LABELS).map(([key, label]) => (
          <div key={key} className={style.stat}>
            <dt>{label}</dt>
            <dd>
              <span className={style.value}>{pokemon.stats[key]}</span>
              <span className={style.bar} aria-hidden="true">
                <span
                  style={{ width: `${(pokemon.stats[key] / MAX_STAT) * 100}%` }}
                />
              </span>
            </dd>
          </div>
        ))}
      </dl>

      <p className={style.description} lang="en">
        {cleanDescription(pokemon.description)}
      </p>
    </article>
  );
}

export default PokemonCard;
