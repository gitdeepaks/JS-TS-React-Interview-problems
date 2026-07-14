/** Ternary Operator (? :)

     ● A concise alternative to if...else statements.

     ● Syntax: condition ? valueIfTrue : valueIfFalse

     ● Returns one of the two expressions based on the condition.

     ● Useful for inline decisions and UI logic.

     ● Keeps code clean and readable when handling simple conditions.

 

Short-Circuiting (|| and &&)

🔹 || (OR Operator)

● Returns the first truthy value.

● Commonly used to assign default values.

● Skips evaluation of right-hand side if left is truthy.

🔹 && (AND Operator)

● Returns the first falsy value (or last if all are truthy).

● Used for conditional execution.

● Skips evaluation of right-hand side if left is falsy.
*/

//conditions

const age = 28;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status);

const input = "" || "Default Value";

console.log(input);

const isLoggedIn = true;

isLoggedIn && console.log("Welcome back");
