import { lineNet, lineTax, toDecimal } from './money.js';

export const HEADER = [
  'Invoice',
  'Customer',
  'Country',
  'Status',
  'Currency',
  'Issued',
  'Due',
  'Description',
  'Quantity',
  'Unit price',
  'Net',
  'Tax',
  'Gross',
];

// Spreadsheets read a plain YYYY-MM-DD as a date; a full ISO timestamp they don't.
const dateOnly = (value) => String(value).slice(0, 10);

export function buildRows(invoices, customers) {
  let rows = [];
  for (const invoice of invoices) {
    for (const line of invoice.lines) {
      const customer = customers.find((c) => c.id === invoice.customerId);
      const net = lineNet(line);
      const tax = lineTax(line);
      rows = [
        ...rows,
        [
          invoice.number,
          customer ? customer.name : invoice.customerId,
          customer?.country ?? '',
          invoice.status,
          invoice.currency,
          dateOnly(invoice.issuedAt),
          dateOnly(invoice.dueAt),
          line.description,
          line.quantity,
          toDecimal(line.unitPrice),
          toDecimal(net),
          toDecimal(tax),
          toDecimal(net + tax),
        ],
      ];
    }
  }
  return rows;
}
