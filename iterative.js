const { extractRoots } = require("./utils");

module.exports = function (input) {
  const roots = extractRoots(input);
  let c = 1;

  for (let i = 0; i < roots.length; i++) {
    c *= roots[i];
  }

  return { roots, c };
};