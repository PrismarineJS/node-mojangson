/* eslint-env mocha */
const assert = require('assert')
const mojangson = require('../')
const data = require('./stringify_test_data.js')

describe('test mojangson.stringify', () => {
  data.forEach(entry => {
    it('should be equal', () => {
      const results = mojangson.stringify(mojangson.parse(entry[0]))
      assert.strictEqual(results, entry[1])
    })
  })

  it('quotes compound keys containing colons, spaces, or special characters and avoids double-escaping "string" key', () => {
    const ast = {
      type: 'compound',
      value: {
        'minecraft:damage': { type: 'int', value: 3 },
        'custom key': { type: 'string', value: 'ok' },
        string: { type: 'string', value: 'a:b' }
      }
    }
    const encoded = mojangson.stringify(ast)
    assert.strictEqual(encoded, '{"minecraft:damage":3,"custom key":ok,string:"a:b"}')
    assert.deepStrictEqual(mojangson.parse(encoded), ast)
  })

  it('escapes backslashes in quoted strings and preserves d suffix on >32-bit integer doubles', () => {
    const ast = {
      type: 'compound',
      value: {
        path: { type: 'string', value: 'C:\\mc\\' },
        timestamp: { type: 'double', value: 5000000000 }
      }
    }
    const encoded = mojangson.stringify(ast)
    assert.strictEqual(encoded, '{path:"C:\\\\mc\\\\",timestamp:5000000000d}')
    assert.deepStrictEqual(mojangson.parse(encoded), ast)
  })

  it('throws on empty input in parse()', () => {
    assert.throws(() => mojangson.parse(''), /Error parsing text/)
  })
})
