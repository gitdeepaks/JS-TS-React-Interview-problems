function isPalindrome(str) {
  const formattedStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reveredStr = formattedStr.split("").reverse().join("");
  return formattedStr === reveredStr;

  //   //   const formattedStr = removeNonAlphaNumeric(str.toLowerCase());
  //   //   const reveredStr = reveredString(formattedStr);
  //   //   return reveredStr === formattedStr;
  //   // }
  //   // function removeNonAlphaNumeric(str) {
  //   //   let formattedStr = "";
  //   //   for (let i = 0; i < str.length; i++) {
  //   //     const char = str[i];
  //   //     if (isAlphaNumeric(char)) {
  //   //       formattedStr += char;
  //   //     }
  //   //   }
  //   //   return formattedStr;
  //   // }
  //   // function isAlphaNumeric(char) {
  //   //   const code = char.charCodeAt(0);
  //   //   return (
  //   //     (code >= 48 && code <= 57) || //Number 0-9
  //   //     (code >= 97 && code <= 122) //Lowercase a-z
  //   //   );
  //   // }
  //   // function reveredString(str) {
  //   //   let rev = "";
  //   //   for (let i = str.length - 1; i >= 0; i--) {
  //   //     rev += str[i];
  //   //   }
  //   //   return rev;
}
// function isPalindrome(s, left = 0, right = s.length - 1) {
//   if (left >= right) return true;
//   if (s[left] !== s[right]) return false;

//   return isPalindrome(s, left + 1, right - 1);
// }
module.exports = isPalindrome;
