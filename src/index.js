import { readFileSync, writeFileSync } from 'node:fs';
import { exportInvoices } from './export.js';
import { readOptions, selectInvoices } from './options.js';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));

try {
  const { invoicesPath, customersPath, out, filter } = readOptions(process.argv.slice(2));
  const invoices = selectInvoices(read(invoicesPath), filter);
  const csv = exportInvoices(invoices, read(customersPath));
  if (out) writeFileSync(out, csv);
  else process.stdout.write(csv);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
