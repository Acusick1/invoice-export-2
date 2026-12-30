import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exportInvoices } from '../src/export.js';

const customers = [{ id: 'c1', name: 'Vellmar, Dorn & Co', country: 'DE' }];
const invoice = (extra = {}) => ({
  number: 'INV-1',
  customerId: 'c1',
  status: 'sent',
  currency: 'EUR',
  issuedAt: '2026-11-02T00:00:00.000Z',
  dueAt: '2026-12-02T00:00:00.000Z',
  lines: [{ description: 'Cabling', quantity: 3, unitPrice: 180, taxRate: 0.2 }],
  ...extra,
});

const dataLines = (csv) => csv.trim().split('\r\n').slice(1);

test('writes one row per line with amounts to 2dp', () => {
  const [row] = dataLines(exportInvoices([invoice()], customers));
  assert.ok(row.endsWith('Cabling,3,1.80,5.40,1.08,6.48'), row);
});

test('quotes names that contain commas', () => {
  const [row] = dataLines(exportInvoices([invoice()], customers));
  assert.ok(row.includes('"Vellmar, Dorn & Co"'));
});

test('leaves drafts out', () => {
  const csv = exportInvoices([invoice({ status: 'draft' })], customers);
  assert.equal(dataLines(csv).length, 0);
});

test('refuses an invoice with no lines', () => {
  assert.throws(() => exportInvoices([invoice({ lines: [] })], customers), /no lines/);
});
