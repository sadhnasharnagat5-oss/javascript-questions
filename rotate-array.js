/** @format */
let arr = [1, 2, 3, 4, 5, 6, 7];
let k = 3;
function rotateRight(arr, k) {
  const n = arr.length;
  if (n <= 1) return arr;

  k %= n;
  if (k === 0) return arr;

  const reverse = (left, right) => {
    while (left < right) {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      left++;
      right--;
    }
  };

  // 1. Reverse entire array
  reverse(0, n - 1);
  // 2. Reverse first k elements
  reverse(0, k - 1);
  // 3. Reverse remaining n - k elements
  reverse(k, n - 1);

  return arr;
}

console.log(rotateRight(arr, k));
