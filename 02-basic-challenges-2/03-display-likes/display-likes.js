function displayLikes(names) {
  const [first, second, third] = names;
  const total = names.length;

  if (total === 0) return "no one likes this";
  if (total === 1) return `${first} likes this`;
  if (total === 2) return `${first} and ${second} like this`;
  if (total === 3) return `${first}, ${second} and ${third} like this`;
  return `${first}, ${second} and ${total - 2} others like this`;
}

module.exports = displayLikes;
