import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeField, toCsvLine } from '../src/csv.js';

test('doubles quotes inside a quoted field', () => {
  assert.equal(escapeField('2" pipe'), '"2"" pipe"');
});

test('empty values become empty fields', () => {
  assert.equal(toCsvLine(['a', null, undefined, 0]), 'a,,,0');
});
