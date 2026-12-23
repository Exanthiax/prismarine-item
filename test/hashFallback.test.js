/* eslint-env mocha */
const assert = require('node:assert/strict')

describe('hash fallback', () => {
  for (const [version, type, data] of [
    ['1.21.5', 'tool', {}],
    ['26.3', 'tool', {}],
    ['26.4', 'consumable', { effects: [{ type: 'unknown' }] }],
    ['26.4.1', 'trim', { material: { materialId: 9999 }, pattern: { patternId: 9999 } }]
  ]) {
    it('sends hash 0 for a ' + type + ' it cannot encode on ' + version, () => {
      const registry = require('prismarine-registry')(version)
      const Item = require('prismarine-item')(registry)
      const item = new Item(registry.itemsByName.stone.id, 1)
      item.components = [{ type, data }]
      item.removedComponents = []
      assert.deepEqual(Item.toHashedNotch(item).components, [{ type, hash: 0 }])
    })
  }
})
