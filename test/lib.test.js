import test from 'node:test'
import assert from 'node:assert/strict'
import { parseIds, filterCampaigns } from '../src/lib.js'
const list = [{ title: 'Water', category: 'Health', price: 30 }, { title: 'Meals', category: 'Food', price: 20 }]
test('reads old and new storage, rejects junk', () => {
  assert.deepEqual(parseIds('[{"id":2},2,3,"x"]'), [2, 3])
  assert.deepEqual(parseIds('{bad'), [])
})
test('searches name or category, limits and sorts', () => {
  assert.equal(filterCampaigns(list, { q: 'wat' })[0].title, 'Water')
  assert.equal(filterCampaigns(list, { q: 'food' })[0].title, 'Meals')
  assert.equal(filterCampaigns(list, { max: 25 }).length, 1)
  assert.equal(filterCampaigns(list, { sort: 'low' })[0].price, 20)
})
