import test from 'node:test';
import assert from 'node:assert/strict';
import { hasRoom } from './capacity.mjs';

test('six-seat boundary', () => {
  assert.equal(hasRoom(5, 6), true);
  assert.equal(hasRoom(6, 6), false);
  assert.equal(hasRoom(7, 6), false);
});
