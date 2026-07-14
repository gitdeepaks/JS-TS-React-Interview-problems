/**
 * apply() Method

Calls a function with a specified this value means you can manually decide what 'this' should refer to when a function runs.
Arguments are provided as an array.
Useful when you already have an array of values to pass as parameters.
call() Method

Also calls a function with a specified this value.
But arguments are passed individually instead of as an array.
bind() Method

Does not call the function immediately.
Instead, it returns a new function with this permanently set.
You can optionally preset some arguments (partial application).
 * 
 */

const user1 = {
  name: "Deepak",
  age: 32,
};
const user2 = {
  name: "Rahul",
  age: 25,
};

// Call () methode invokes a function with specified immidiatly with specified this value and arguments provided individually(comma-separated)
function printDetails(city, country) {
  console.log(
    `Name:${this.name},Age: ${this.age}, Location: ${city}, Country:${country}`,
  );
}

printDetails.call(user1, "Delhi", "India");
printDetails.apply(user2, ["Jaipur", "Rajasthan"]);

const deepakDetails = printDetails.bind(user2, "Delhi", "India");

console.log(deepakDetails);
deepakDetails();

const obj = {
  name: "Sankhyan",
  greet: function () {
    return `Hello, ${this.name}`;
  },
};

const greetFn = obj.greet.bind(obj);

console.log(greetFn());
