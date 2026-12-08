import { ALL_TYPES, typeLabel } from '../../utils/pokemon.js';
import style from './filter.module.css';

/** Boutons de filtre : "Tous" + un bouton par type. */
function Filter({ types, selectedType, onSelect }) {
  const buttons = [ALL_TYPES, ...types];

  return (
    <div className={style.filter} role="group" aria-label="Filtrer par type">
      {buttons.map((type) => {
        const isAll = type === ALL_TYPES;
        return (
          <button
            key={type}
            type="button"
            className={`${style.button} ${isAll ? style.all : `type-${type}`}`}
            aria-pressed={selectedType === type}
            onClick={() => onSelect(type)}
          >
            {isAll ? 'Tous' : typeLabel(type)}
          </button>
        );
      })}
    </div>
  );
}

export default Filter;
