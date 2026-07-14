/**
 * 
 * Spread Operator (...)

     ● Used to unpack elements from arrays or properties from objects.

     ● Mostly used in function calls, array/object cloning, and merging.

     ● Does not mutate original data (when cloning/merging).

 🔹 Examples:

     ● [...arr] – clones an array

     ● {...obj} – clones an object

     ● func(...arr) – spreads array values as individual arguments

Rest Operator (...)

      ● Used to gather multiple arguments or values into a single array or object.

      ● Works in function parameters and destructuring.

      ● Allows handling of variable number of arguments.
 */

// const newArr = [...oldArr];

// const newObj = [...oldObj];

const nums = [1, 2, 3];

const copy = [...nums];

console.log(copy);

const newStu = {
  name: "Deepak",
};

const copy1 = { ...newStu, age: 32 };

console.log(copy1);

const a = [1, 2, 3];

const b = [4, 5, 6];

const merg = [...a, ...b];

function sum(a, b, c) {
  return a + b + c;
}

const val = [1, 2, 3];

console.log(sum(...val));

// Rest

function logAll(...str) {
  console.log(str);
}

logAll("pen", "pencil", "eraser");

const [first, ...rest] = [10, 20, 30, 40];

console.log(first, rest);
