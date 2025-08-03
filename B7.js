const sumArrays = (...arrays) => arrays.map(arr => arr.reduce((total, num) => total + num, 0));
const result = sumArrays([1, 2, 3], [4, 5, 6], [10, 20]);
console.log(result);
