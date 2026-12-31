import assert from 'assert/strict';
import { findCanadianPlace, matchRoastersByLocation, normalizePlace, LocatableRoaster } from '../src/lib/canadaPlaces';

const roaster = (id: string, city: string | null, state: string | null, extra: Partial<LocatableRoaster> = {}): LocatableRoaster => ({
  id, city, state, address: null, country: 'Canada', latitude: null, longitude: null, ...extra,
});

const roasters = [
  roaster('mtl-plain', 'Montreal', 'Quebec'),
  roaster('mtl-accent', 'Montréal', 'Québec'),
  roaster('ste-julie', 'Sainte-Julie', 'Quebec'),
  roaster('qc-city', 'Quebec City', 'Quebec'),
  roaster('hamilton', 'Hamilton', 'Ontario'),
  roaster('toronto', 'Toronto', 'Ontario'),
  roaster('mississauga', 'Mississauga', 'Ontario'),
  roaster('on-coords', 'Tiny Hamlet', 'Ontario', { latitude: 43.7, longitude: -79.75 }),
  roaster('london-on', 'London', 'Ontario'),
  roaster('london-uk', 'London', null, { country: 'United Kingdom' }),
  roaster('nowhere', null, null),
];
const find = (location: string, radius = 25) => matchRoastersByLocation(roasters, location, radius).map((r) => r.id);

assert.equal(normalizePlace('St-Jérôme'), normalizePlace('Saint-Jerome'));
assert.equal(findCanadianPlace('Québec')?.name, findCanadianPlace('quebec city')?.name);
assert.equal(findCanadianPlace('Hamilton', 'BC'), null);
assert.equal(findCanadianPlace('Atlantis'), null);

// Accents make no difference
assert.deepEqual(find('Montréal'), find('Montreal'));
assert.deepEqual(find('Montréal').slice(0, 2), ['mtl-plain', 'mtl-accent']);
assert.deepEqual(find('Québec'), find('Quebec'));
assert.deepEqual(find('Québec').sort(), ['mtl-accent', 'mtl-plain', 'qc-city', 'ste-julie']);

// A town with no roasters of its own finds its neighbours, nearest first
assert.deepEqual(find('Brampton'), ['on-coords', 'mississauga']);
assert.deepEqual(find('Longueuil'), ['mtl-plain', 'mtl-accent', 'ste-julie']);
assert.deepEqual(find('Brampton', 1), []);

// Provinces, abbreviations and countries
assert.deepEqual(find('Hamilton, ON'), ['hamilton']);
assert.deepEqual(find('Hamilton, Ontario, Canada'), ['hamilton']);
assert.equal(find('ON').length, 5);
assert.equal(find('Canada').length, roasters.length - 1);

// The Canadian town comes first, and the same name elsewhere still shows
assert.deepEqual(find('London'), ['london-on', 'london-uk']);
assert.deepEqual(find('United Kingdom'), ['london-uk']);
assert.deepEqual(find('Atlantis'), []);
assert.deepEqual(find(' , '), roasters.map((r) => r.id));

console.log('testCanadaPlaces: OK');
