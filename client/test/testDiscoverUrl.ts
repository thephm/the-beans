import test from 'node:test'
import assert from 'node:assert/strict'
import { readDiscoverSearch, updateDiscoverQuery } from '../src/lib/discoverUrl'

test('a search survives a round trip through the URL', () => {
  const search = { search: 'café & thé', location: 'Québec' }
  const query = updateDiscoverQuery('', search)
  assert.deepEqual(readDiscoverSearch(new URLSearchParams(query!)), search)
})

test('clearing a search removes it from the URL', () => {
  assert.equal(updateDiscoverQuery('search=decaf&location=Ottawa', { search: '', location: '' }), '')
})

test('unrelated parameters are kept', () => {
  assert.equal(
    updateDiscoverQuery('utm_source=news&search=old', { search: 'new', location: '' }),
    'utm_source=news&search=new',
  )
})

test('a URL that already matches is left alone', () => {
  assert.equal(updateDiscoverQuery('?specialty=Decaf', { search: 'Decaf ', location: '' }), null)
})

test('a new search replaces a specialty link', () => {
  assert.equal(updateDiscoverQuery('specialty=Decaf', { search: 'espresso', location: '' }), 'search=espresso')
})
