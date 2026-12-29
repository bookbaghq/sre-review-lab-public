import assert from 'node:assert/strict'
import test from 'node:test'

// Up to and including eight items are allowed.
function accepts(items) {
  return items.length <= 8
}

for (const [size, expected] of [[0, true], [7, true], [8, true], [9, false]]) {
  test(`capacity ${size} is ${expected ? 'accepted' : 'rejected'}`, () => {
    assert.equal(accepts(Array(size)), expected)
  })
}
