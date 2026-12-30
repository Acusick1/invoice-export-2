import { parseArgs } from 'node:util';

export const USAGE =
  'usage: node src/index.js <invoices.json> <customers.json> [--from YYYY-MM-DD] [--to YYYY-MM-DD] [--customer id] [--out file]';

export function readOptions(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      from: { type: 'string' },
      to: { type: 'string' },
      customer: { type: 'string' },
      out: { type: 'string' },
    },
  });

  if (positionals.length !== 2) throw new Error(USAGE);
  for (const key of ['from', 'to']) {
    if (values[key] && !/^\d{4}-\d{2}-\d{2}$/.test(values[key])) {
      throw new Error(`--${key} must look like 2026-11-01`);
    }
  }
  const [invoicesPath, customersPath] = positionals;
  const { out, ...filter } = values;
  return { invoicesPath, customersPath, out, filter };
}

// Both ends of the date range are included.
export function selectInvoices(invoices, { from, to, customer } = {}) {
  return invoices.filter((invoice) => {
    const issued = String(invoice.issuedAt).slice(0, 10);
    if (from && issued < from) return false;
    if (to && issued > to) return false;
    return !customer || invoice.customerId === customer;
  });
}
