function areAllCharactersUnique(str) {
  const charCount = {};

  for (const char of str) {
    if (charCount[char]) {
      return false;
    }

    charCount[char] = true;
  }

  return true;
}

module.exports = areAllCharactersUnique;
