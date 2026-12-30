import { lineNet, lineTax, toDecimal } from './money.js';

export const HEADER = [
  'Invoice',
  'Customer',
  'Country',
  'Status',
  'Issued',
  'Due',
  'Description',
  'Quantity',
  'Unit price',
  'Net',
  'Tax',
  'Gross',
];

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
          invoice.issuedAt,
          invoice.dueAt,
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
