// Polynomial Constant Finder - Iterative Approach Only

const fs = require("fs");

// Read input JSON
const input = JSON.parse(fs.readFileSync("input.json", "utf8"));

// Decode value from given base
function decodeValue(base, value) {
  return parseInt(value, parseInt(base));
}

// Extract roots (iterative)
function getRoots(data) {
  const k = data.keys.k;
  const roots = [];

  for (let i = 1; i <= k; i++) {
    const base = data[i].base;
    const value = data[i].value;
    roots.push(decodeValue(base, value));
  }
  return roots;
}

// Calculate constant c (iterative)
function findConstant(roots) {
  let c = 1;
  for (let i = 0; i < roots.length; i++) {
    c *= roots[i];
  }
  return c;
}

// Main execution
const roots = getRoots(input);
const c = findConstant(roots);

// Output
console.log("Decoded Roots:", roots);
console.log("Constant c =", c);

// Save to output.json
fs.writeFileSync(
  "output.json",
  JSON.stringify({ roots, c }, null, 2)
);