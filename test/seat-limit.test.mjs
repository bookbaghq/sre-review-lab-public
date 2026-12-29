import assert from 'node:assert/strict'
import test from 'node:test'

// Up to and including six seats are allowed.
function accepts(items) {
  return items.length <= 6
}

for (const [size, expected] of [[0, true], [5, true], [6, true], [7, false]]) {
  test(`seat count ${size} is ${expected ? 'accepted' : 'rejected'}`, () => {
    assert.equal(accepts(Array(size)), expected)
  })
}
