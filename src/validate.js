const REQUIRED = ['number', 'customerId', 'status', 'currency', 'issuedAt', 'dueAt'];

export function validateInvoice(invoice) {
  for (const field of REQUIRED) {
    if (invoice[field] === undefined || invoice[field] === '') {
      throw new Error(`Invoice ${invoice.number ?? '?'} is missing ${field}`);
    }
  }
  if (!Array.isArray(invoice.lines) || invoice.lines.length === 0) {
    throw new Error(`Invoice ${invoice.number} has no lines`);
  }
  for (const line of invoice.lines) {
    if (!Number.isInteger(line.unitPrice) || typeof line.quantity !== 'number') {
      throw new Error(`Invoice ${invoice.number} has a bad line: ${line.description}`);
    }
  }
  return invoice;
}

export function exportable(invoices) {
  return invoices.filter((invoice) => invoice.status !== 'draft').map(validateInvoice);
}
