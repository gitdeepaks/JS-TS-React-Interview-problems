function countOccurrences(str, char) {
  let count = 0;

  for (c of str) {
    if (c === char) count++;
  }

  return count;
}

// const countOccurrences = (str, char) => str.split(char).length - 1;

module.exports = countOccurrences;
