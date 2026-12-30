import { exportable } from './validate.js';
import { buildRows, HEADER } from './rows.js';
import { toCsvLine } from './csv.js';

export function exportInvoices(invoices, customers) {
  const rows = buildRows(exportable(invoices), customers);
  return [HEADER, ...rows].map(toCsvLine).join('\r\n') + '\r\n';
}
