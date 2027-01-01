export interface DiscoverSearch {
  search: string
  location: string
}

/** Reads the search described by a Discover page query string. */
export function readDiscoverSearch(params: { get(name: string): string | null }): DiscoverSearch {
  return {
    // Specialty links (?specialty=) fill the same field as a typed search
    search: (params.get('specialty') || params.get('search') || '').trim(),
    location: (params.get('location') || '').trim(),
  }
}

/**
 * Returns the query string that describes the search, keeping unrelated parameters.
 * Returns null when the current query string already describes it.
 */
export function updateDiscoverQuery(currentQuery: string, next: DiscoverSearch): string | null {
  const params = new URLSearchParams(currentQuery)
  const current = readDiscoverSearch(params)
  const search = next.search.trim()
  const location = next.location.trim()
  if (current.search === search && current.location === location) return null

  params.delete('specialty')
  if (search) params.set('search', search)
  else params.delete('search')
  if (location) params.set('location', location)
  else params.delete('location')
  return params.toString()
}
