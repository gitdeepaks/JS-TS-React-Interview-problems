function highestScoringWord(str) {
  const words = str.split(" ");

  const scores = words.map((w) => {
    let score = 0;
    for (const letter of w) {
      score += letter.charCodeAt(0) - 96;
    }

    return score;
  });

  let hieghstScore = 0;
  let hieghstIndex = 0;

  for (let i = 0; i <= scores.length; i++) {
    if (scores[i] > hieghstScore) {
      hieghstScore = scores[i];
      hieghstIndex = i;
    }
  }

  return words[hieghstIndex];
}

module.exports = highestScoringWord;
