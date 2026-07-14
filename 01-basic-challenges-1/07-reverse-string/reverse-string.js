// function reverseString(str) {
//   return str.split("").reverse().join("");
// }
function reverseString(str) {
  let reveresed = "";

  for (const char of str) {
    reveresed = char + reveresed;
  }

  return reveresed;
}

module.exports = reverseString;
