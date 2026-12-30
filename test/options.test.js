import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readOptions, selectInvoices } from '../src/options.js';

const invoices = [
  { number: 'A', customerId: 'c1', issuedAt: '2026-11-01T00:00:00.000Z' },
  { number: 'B', customerId: 'c2', issuedAt: '2026-11-30T00:00:00.000Z' },
];

test('date range includes both ends', () => {
  const picked = selectInvoices(invoices, { from: '2026-11-01', to: '2026-11-30' });
  assert.equal(picked.length, 2);
});

test('filters by customer', () => {
  assert.deepEqual(selectInvoices(invoices, { customer: 'c2' }).map((i) => i.number), ['B']);
});

test('rejects a badly written date', () => {
  assert.throws(() => readOptions(['a.json', 'b.json', '--from', '1/11/2026']), /--from/);
});
