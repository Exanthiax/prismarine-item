/* eslint-env mocha */
const assert = require('node:assert/strict')

describe('item equality with long custom data', () => {
  const registry = require('prismarine-registry')('26.4')
  const Item = require('../')(registry)
  const book = value => Item.fromNotch({
    itemId: registry.itemsByName.enchanted_book.id,
    itemCount: 1,
    components: [{ type: 'custom_data', data: { type: 'compound', value: { id: { type: 'long', value } } } }],
    removeComponents: []
  })
  it('compares full-width longs without converting to JSON or Number', () => {
    assert.equal(Item.equal(book(1n << 54n), book(1n << 54n)), true)
    assert.equal(Item.equal(book(1n << 54n), book((1n << 54n) + 1n)), false)
  })
})

describe('long tags in a rebuilt stack', () => {
  for (const version of ['1.12.2', '1.20.4', '26.4']) {
    it(`equal the decoded ones on ${version}`, () => {
      const Item = require('../')(version)
      class Decoded extends Array {}
      const tag = value => ({ type: 'compound', name: '', value: { time: { type: 'long', value } } })
      const stack = value => new Item(1, 1, 0, tag(value))
      assert.equal(Item.equal(stack(Decoded.from([1, 2])), stack([1, 2])), true)
      assert.equal(Item.equal(stack(Decoded.from([1, 2])), stack([1, 3])), false)
    })
  }

  it('equal the decoded ones inside components on 26.4', () => {
    const Item = require('../')('26.4')
    class Decoded extends Array {}
    const stack = value => Item.fromNotch({ itemId: 1, itemCount: 1, components: [{ type: 'custom_data', data: { type: 'compound', value: { time: { type: 'long', value } } } }], removeComponents: [] })
    assert.equal(Item.equal(stack(Decoded.from([1, 2])), stack([1, 2])), true)
    assert.equal(Item.equal(stack(Decoded.from([1, 2])), stack([1, 3])), false)
  })
})
