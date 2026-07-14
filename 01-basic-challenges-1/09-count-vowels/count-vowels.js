function countVowels(str) {
  const formattedStr = str.toLowerCase();
  let count = 0;

  for (const char of formattedStr) {
    if ("aeiou".includes(char)) count++;
  }

  return count;
}

module.exports = countVowels;
