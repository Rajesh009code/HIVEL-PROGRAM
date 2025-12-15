function decodeValue(base, value) {
  return parseInt(value, parseInt(base));
}

function extractRoots(input) {
  const k = input.keys.k;
  const roots = [];

  for (let i = 1; i <= k; i++) {
    const { base, value } = input[i];
    roots.push(decodeValue(base, value));
  }
  return roots;
}

module.exports = { decodeValue, extractRoots };
