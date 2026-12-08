// Tests des fonctions utilitaires : lancer avec `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  ALL_TYPES,
  TYPE_LABELS,
  cleanDescription,
  filterPokemon,
  formatName,
  formatNumber,
  getTypes,
} from './pokemon.js';

const pokedex = JSON.parse(
  readFileSync(new URL('../data/Pokemon-data.json', import.meta.url), 'utf8')
);

test('les données contiennent 500 Pokémon avec des id uniques', () => {
  assert.equal(pokedex.length, 500);
  assert.equal(new Set(pokedex.map((p) => p.id)).size, 500);
});

test('chaque type des données a un nom français', () => {
  for (const type of getTypes(pokedex)) {
    assert.ok(TYPE_LABELS[type], `type sans traduction : ${type}`);
  }
});

test('getTypes ne renvoie aucun doublon et inclut les seconds types', () => {
  const types = getTypes(pokedex);
  assert.equal(types.length, new Set(types).size);
  assert.ok(types.includes('flying')); // seulement en second type chez Dracaufeu, etc.
});

test('filtre "Tous" renvoie la liste complète', () => {
  assert.equal(filterPokemon(pokedex, { type: ALL_TYPES }).length, 500);
  assert.equal(filterPokemon(pokedex).length, 500);
});

test('filtre par type garde aussi les Pokémon dont c\'est le second type', () => {
  const flying = filterPokemon(pokedex, { type: 'flying' });
  assert.ok(flying.length > 0);
  assert.ok(flying.every((p) => p.types.includes('flying')));
  assert.ok(flying.some((p) => p.name === 'charizard'));
});

test('recherche par nom, sans tenir compte de la casse ni des accents', () => {
  const result = filterPokemon(pokedex, { search: '  PIKA ' });
  assert.deepEqual(
    result.map((p) => p.name),
    ['pikachu']
  );
  assert.equal(filterPokemon(pokedex, { search: 'Pikâ' }).length, 1);
});

test('recherche par numéro', () => {
  assert.deepEqual(
    filterPokemon(pokedex, { search: '#025' }).map((p) => p.name),
    ['pikachu']
  );
  const sept = filterPokemon(pokedex, { search: '7' }).map((p) => p.id);
  assert.ok(sept.includes(7) && sept.includes(70));
});

test('type et recherche se combinent', () => {
  assert.equal(filterPokemon(pokedex, { type: 'water', search: 'pikachu' }).length, 0);
  assert.equal(filterPokemon(pokedex, { type: 'electric', search: 'pikachu' }).length, 1);
});

test('formatName et formatNumber', () => {
  assert.equal(formatName('bulbasaur'), 'Bulbasaur');
  assert.equal(formatName('nidoran-f'), 'Nidoran♀');
  assert.equal(formatName('deoxys-normal'), 'Deoxys');
  assert.equal(formatNumber(7), '#007');
  assert.equal(formatNumber(493), '#493');
});

test('cleanDescription retire les sauts de ligne et césures', () => {
  assert.equal(
    cleanDescription('It uses its whis­\nkers to maintain\nits balance.\fIt apparently'),
    'It uses its whiskers to maintain its balance. It apparently'
  );
  assert.equal(cleanDescription('this POKéMON.'), 'this Pokémon.');
  for (const p of pokedex) {
    assert.doesNotMatch(cleanDescription(p.description), /[\n\f­]/);
  }
});
