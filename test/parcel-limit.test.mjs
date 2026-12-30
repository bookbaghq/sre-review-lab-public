import assert from 'node:assert/strict';
import test from 'node:test';

function acceptsParcel(itemCount) {
  return itemCount <= 16;
}

test('Accepts 0 items', () => {
  assert.equal(acceptsParcel(0), true);
});

test('Accepts 15 items', () => {
  assert.equal(acceptsParcel(15), true);
});

test('Accepts 16 items', () => {
  assert.equal(acceptsParcel(16), true);
});

test('Rejects 17 items', () => {
  assert.equal(acceptsParcel(17), false);
});
