/** @format */

let arr = [0, 2, 5, 8, 0, 9, 8, 6];
function moveZero(arr) {
  let x = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      [arr[x], arr[i]] = [arr[i], arr[x]];
      x++;
    }
  }
  return arr;
}
console.log(moveZero(arr));
