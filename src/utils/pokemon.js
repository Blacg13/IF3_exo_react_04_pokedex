// Fonctions utilitaires du Pokédex (sans React, pour pouvoir les tester facilement).

/** Noms français des types (les données sont en anglais). */
export const TYPE_LABELS = {
  normal: 'Normal',
  fire: 'Feu',
  water: 'Eau',
  grass: 'Plante',
  electric: 'Électrik',
  ice: 'Glace',
  fighting: 'Combat',
  poison: 'Poison',
  ground: 'Sol',
  flying: 'Vol',
  psychic: 'Psy',
  bug: 'Insecte',
  rock: 'Roche',
  ghost: 'Spectre',
  dragon: 'Dragon',
  dark: 'Ténèbres',
  steel: 'Acier',
  fairy: 'Fée',
};

/** Noms français des statistiques, dans l'ordre d'affichage. */
export const STAT_LABELS = {
  hp: 'PV',
  attack: 'Attaque',
  defense: 'Défense',
  'special-attack': 'Attaque Spé.',
  'special-defense': 'Défense Spé.',
  speed: 'Vitesse',
};

/** Valeur maximale possible d'une statistique de base. */
export const MAX_STAT = 255;

export const ALL_TYPES = 'all';

export function typeLabel(type) {
  return TYPE_LABELS[type] ?? type;
}

// Noms qui ne se déduisent pas simplement de l'identifiant de l'API.
const SPECIAL_NAMES = {
  'nidoran-f': 'Nidoran♀',
  'nidoran-m': 'Nidoran♂',
  'mr-mime': 'Mr. Mime',
  'mime-jr': 'Mime Jr.',
  'ho-oh': 'Ho-Oh',
  'porygon-z': 'Porygon-Z',
};

/** "bulbasaur" -> "Bulbasaur", "deoxys-normal" -> "Deoxys". */
export function formatName(name) {
  if (SPECIAL_NAMES[name]) return SPECIAL_NAMES[name];
  const base = name.split('-')[0];
  return base.charAt(0).toUpperCase() + base.slice(1);
}

/** 7 -> "#007" */
export function formatNumber(id) {
  return `#${String(id).padStart(3, '0')}`;
}

/** Retire les retours à la ligne et coupures de mots hérités des jeux Game Boy. */
export function cleanDescription(text) {
  return text
    .replace(/­\s*/g, '') // césure "whis-\nkers" -> "whiskers"
    .replace(/[\n\f]+/g, ' ')
    .replace(/POKéMON/g, 'Pokémon')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Liste des types présents dans les données, sans doublon. */
export function getTypes(pokedex) {
  return [...new Set(pokedex.flatMap((pokemon) => pokemon.types))];
}

/** Minuscules et sans accents, pour une recherche tolérante. */
function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Filtre par type (ou "all") et par recherche (nom ou numéro).
 */
export function filterPokemon(pokedex, { type = ALL_TYPES, search = '' } = {}) {
  const query = normalize(search).replace(/^#/, '');
  return pokedex.filter((pokemon) => {
    if (type !== ALL_TYPES && !pokemon.types.includes(type)) return false;
    if (!query) return true;
    if (/^\d+$/.test(query)) {
      // "7" trouve 7, 70, 700... ; "007" trouve uniquement le n°7.
      return (
        String(pokemon.id).startsWith(query) ||
        formatNumber(pokemon.id).slice(1).startsWith(query)
      );
    }
    return (
      normalize(pokemon.name).includes(query) ||
      normalize(formatName(pokemon.name)).includes(query)
    );
  });
}
