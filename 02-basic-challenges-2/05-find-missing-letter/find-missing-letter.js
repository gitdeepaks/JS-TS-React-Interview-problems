function findMissingLetter(arr) {
  //   const alphabet = Array.from({ length: 52 }, (_, i) =>
  //     String.fromCharCode(i < 26 ? 97 + i : 65 + i - 26),
  //   ).join("");

  //   const startIndex = alphabet.indexOf(arr[0]);

  //   for (let i = 0; i < arr.length; i++) {
  //     if (arr[i] !== alphabet[startIndex + i]) {
  //       return alphabet[startIndex + i];
  //     }
  //   }

  //   return "";

  let start = arr[0].charCodeAt(0);

  for (const a of arr) {
    const current = a.charCodeAt(0);
    if (current - start > 1) {
      return String.fromCharCode(start + 1);
    }
    start = current;
  }

  return "";
}

module.exports = findMissingLetter;
