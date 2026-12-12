/** @format */

let arr = [7, 1, 5, 3, 6, 4];

function buySellStock() {
  let minStockValue = arr[0];
  let maxProfit = 0;
  for (let val of arr) {
    let profit = val - minStockValue;
    if (profit > maxProfit) {
      maxProfit = profit;
    }
    if (minStockValue > val) {
      minStockValue = val;
    }
  }
  return maxProfit;
}
console.log(buySellStock(arr));
