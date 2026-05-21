const fs = require('node:fs');
const path = require('node:path');

const css = fs.readFileSync(path.join(__dirname, '../dist/index.css'), 'utf8');

console.log(css);

const hasBrokenSelector = /\.order-table \.product-row/.test(css);
const hasExpectedSelector = /\.order-table-[A-Za-z0-9_-]{6} \.product-row/.test(
  css,
);

if (hasBrokenSelector || !hasExpectedSelector) {
  console.error('\nReproduced: the second :is() branch lost the CSS Modules hash.');
  process.exit(1);
}

console.log('\nNot reproduced.');
