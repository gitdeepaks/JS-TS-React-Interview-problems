function formatPhoneNumber(numbers) {
  const areaCode = numbers.slice(0, 3).join("");

  const preFix = numbers.slice(3, 6).join("");

  const lineNumner = numbers.slice(6).join("");

  return `(${areaCode}) ${preFix}-${lineNumner}`;
}

module.exports = formatPhoneNumber;
