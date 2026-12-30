# invoice-export

Turns the invoices dump from billing into a CSV that accounts can open in a
spreadsheet.

## Run

    node src/index.js data/invoices.json data/customers.json > export.csv

You get one row per invoice line. Draft invoices are left out. Each row says
which currency its amounts are in, and dates are written as `YYYY-MM-DD`.

## Input

- `invoices.json`: `number`, `customerId`, `status`, `currency`, `issuedAt`,
  `dueAt` and a list of `lines` (`description`, `quantity`, `unitPrice` in minor
  units, `taxRate`).
- `customers.json`: `id`, `name`, `country`.

Narrow it down with `--from`, `--to` (issue date) or `--customer c1`. `--out file.csv` saves straight to a file.

## Test

    npm test
