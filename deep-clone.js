/** @format */

let obj = {
  name: "sadhna",
  getName: function () {
    console.log(this.name);
  },
  arr: [1, 2, 3, 4],
  date: new Date(),
};
function deepClone(obj) {
  if (typeof obj !== "object" || obj === null) {
    return obj;
  }
  if (obj instanceof Date) {
    return new Date(obj);
  }
  let clone = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    clone[key] = deepClone(obj[key]);
  }
  return clone;
}

let obj2 = deepClone(obj);
obj2.arr[1] = 7;
obj2.name = "sss";
console.log(obj, obj2);
