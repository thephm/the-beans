import { readFileSync } from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { normalizeForSearch } from './searchText';

// Canadian towns and cities with coordinates, derived from GeoNames
// (https://www.geonames.org, CC BY 4.0). See docs/search/api.md.
export interface Place {
  name: string;
  province: string;
  latitude: number;
  longitude: number;
  population: number;
}

export interface LocatableRoaster {
  id: string;
  city: string | null;
  state: string | null;
  address: string | null;
  country: string | null;
  latitude: number | null;
  longitude: number | null;
}

const PROVINCE_ALIASES: Record<string, string> = {
  ab: 'alberta',
  bc: 'british columbia',
  'colombie britannique': 'british columbia',
  mb: 'manitoba',
  nb: 'new brunswick',
  'nouveau brunswick': 'new brunswick',
  nl: 'newfoundland and labrador',
  newfoundland: 'newfoundland and labrador',
  'terre neuve et labrador': 'newfoundland and labrador',
  ns: 'nova scotia',
  'nouvelle ecosse': 'nova scotia',
  nt: 'northwest territories',
  nu: 'nunavut',
  on: 'ontario',
  pe: 'prince edward island',
  pei: 'prince edward island',
  'ile du prince edouard': 'prince edward island',
  qc: 'quebec',
  sk: 'saskatchewan',
  yt: 'yukon',
};

// "Montréal", "MONTREAL" and "St-Jérôme" / "Saint-Jérôme" should compare equal.
export const normalizePlace = (value: string): string =>
  normalizeForSearch(value)
    .replace(/&/g, ' and ')
    .replace(/[.'’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\bste\b/g, 'sainte')
    .replace(/\bst\b/g, 'saint');

const normalizeProvince = (value: string): string => {
  const normalized = normalizePlace(value);
  return PROVINCE_ALIASES[normalized] || normalized;
};

let placesByName: Map<string, Place[]> | undefined;

const loadPlaces = (): Map<string, Place[]> => {
  if (!placesByName) {
    const rows = parse(readFileSync(path.resolve(__dirname, '../../data/canada-places.csv')), {
      columns: true,
      skip_empty_lines: true,
    }) as Record<string, string>[];
    const byName = new Map<string, Place[]>();
    // The file is sorted by population, so the first match is the largest place.
    for (const row of rows) {
      const place: Place = {
        name: row.name,
        province: row.province,
        latitude: Number(row.latitude),
        longitude: Number(row.longitude),
        population: Number(row.population),
      };
      const key = normalizePlace(place.name);
      byName.set(key, [...(byName.get(key) || []), place]);
    }
    placesByName = byName;
  }
  return placesByName;
};

export const findCanadianPlace = (city?: string | null, province?: string | null): Place | null => {
  if (!city) return null;
  const key = normalizePlace(city);
  // The English "Quebec City" is listed under its official name, "Québec".
  const matches = loadPlaces().get(key === 'quebec city' ? 'quebec' : key);
  if (!matches) return null;
  if (!province) return matches[0];
  const wanted = normalizeProvince(province);
  return matches.find((place) => normalizeProvince(place.province) === wanted) || null;
};

const splitLocation = (location: string): string[] =>
  location.split(',').map((part) => part.trim()).filter((part) => normalizePlace(part));

export const distanceKm = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const toRad = (deg: number) => deg * (Math.PI / 180);
  const a = Math.sin(toRad(lat2 - lat1) / 2) ** 2
    + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(toRad(lon2 - lon1) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const isCanadian = (roaster: LocatableRoaster) =>
  normalizePlace(roaster.country || '') === 'canada';

const roasterPlace = (roaster: LocatableRoaster): Place | null => {
  if (!isCanadian(roaster) || !roaster.city) return null;
  return findCanadianPlace(roaster.city, roaster.state)
    || findCanadianPlace(splitLocation(roaster.city)[0]);
};

/**
 * Picks the roasters for a typed location and orders them:
 * 1. in the named Canadian town, 2. within the radius, nearest first,
 * 3. any other text match (a province, a country, a town elsewhere).
 * Within groups 1 and 3 the incoming order is kept.
 */
export const matchRoastersByLocation = <T extends LocatableRoaster>(
  roasters: T[],
  location: string,
  radiusKm: number
): T[] => {
  const parts = splitLocation(location);
  if (parts.length === 0) return roasters;

  // "Hamilton, ON, Canada": the country adds nothing to the lookup.
  const [city, province] = parts.filter((part) => normalizePlace(part) !== 'canada');
  const origin = city ? findCanadianPlace(city, province) : null;

  const matchesText = (roaster: T) => {
    const fields = [roaster.city, roaster.state, roaster.address, roaster.country]
      .map((value) => ` ${normalizePlace(value || '')} `);
    const state = normalizeProvince(roaster.state || '');
    return parts.every((part, index) => {
      const text = normalizePlace(part);
      const alias = PROVINCE_ALIASES[text];
      if (alias && (index > 0 || text.length <= 3)) return state === alias;
      return fields.some((field) => field.includes(text));
    });
  };

  const inTown: T[] = [];
  const nearby: { roaster: T; distance: number }[] = [];
  const elsewhere: T[] = [];

  for (const roaster of roasters) {
    const place = roasterPlace(roaster);
    if (origin && place && place === origin) {
      inTown.push(roaster);
      continue;
    }
    // Fall back to the centre of the roaster's town when it has no coordinates.
    const latitude = roaster.latitude ?? place?.latitude;
    const longitude = roaster.longitude ?? place?.longitude;
    if (origin && latitude != null && longitude != null) {
      const distance = distanceKm(origin.latitude, origin.longitude, latitude, longitude);
      if (distance <= radiusKm) {
        nearby.push({ roaster, distance });
        continue;
      }
    }
    if (matchesText(roaster)) elsewhere.push(roaster);
  }

  nearby.sort((a, b) => a.distance - b.distance);
  return [...inTown, ...nearby.map((entry) => entry.roaster), ...elsewhere];
};
