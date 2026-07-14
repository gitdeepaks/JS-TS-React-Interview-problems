const numbers = [1, 2, 3, 4, 5];

/**
 * map: Transforms array elements with a provided function, creating a new array.
 */

const newNumber = numbers.map((num, index) => {
  console.log(index);
  console.log(num);

  return num * 2;
});

console.log(newNumber);

/**
 * filter: Creates a new array with elements that satisfy a specified condition.
 */

const evenNumbers = numbers.filter((num) => {
  return num % 2 === 0;
});

console.log(evenNumbers);

/**
 * reduce: Accumulates array elements into a single value using a provided function.
 */

const sum = numbers.reduce((acc, currVal) => {
  return acc + currVal;
}, 29);

console.log(sum);

/**
 * forEach: Iterates through array elements and applies a function without creating a new array.
 */
const myForeach = numbers.forEach((num) => console.log(num));

console.log(myForeach);

/**
 * find: Returns the first array element that satisfies a specified condition.
 */
const foundNumbers = numbers.find((num) => {
  return num > 2;
});

console.log(foundNumbers);

/**
 * some: Checks if at least one array element satisfies a condition.
 */
const hasEvenNumber = numbers.some((num) => {
  return num % 2 === 0;
});

console.log(hasEvenNumber);

/**
 * every: Checks if all array elements satisfy a condition.
 */

const allNumsGreatedThanZero = numbers.every((num) => num > 0);

console.log(allNumsGreatedThanZero);
