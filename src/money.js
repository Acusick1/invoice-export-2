// Amounts are held as integers in minor units (pence, cents) until printed.

export function lineNet(line) {
  return Math.round(line.quantity * line.unitPrice);
}

export function lineTax(line) {
  return Math.round(lineNet(line) * (line.taxRate ?? 0));
}

export function toDecimal(minor) {
  return (minor / 100).toFixed(2);
}
