/**
 * slice() - It is used to take out a portion of an array.

It does not change the original array.
It takes two values: start position and end position.
It returns a new array from the given start to end (end is not included).
splice() - It is used to add or remove elements in an array.

It changes the original array.
It can remove elements from any position.
It can also insert new elements at any position.
Used when you want to modify the array.
 */
let items = ["pen", "pencil", "Eraser", "Sharpner"];
items.splice(2, 1);

items.splice(1, 0, "Marker");
items.splice(2, 2, "scale", "rular");
console.log(items);

let cart = ["Milk", "Bread", "Butter", "Eggs", "Juice"];

const preview = cart.slice(1, 4);

console.log(preview);
console.log(cart);
