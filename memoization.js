/** @format */

function memoize(fn) {
  let cache = {};

  return function (...arg) {
    let key = JSON.stringify(arg);

    if (cache[key]) {
      console.log("Fetching from cache for:", arg);
      return cache[key];
    }

    let result = fn(...arg);
    cache[key] = result;

    return result;
  };
}
function sum(a, b) {
  return a + b;
}
var memo = memoize(sum);
console.log(memo(2, 3));
console.log(memo(2, 3));
