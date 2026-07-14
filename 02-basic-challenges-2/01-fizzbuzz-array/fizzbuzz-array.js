function fizzBuzzArray(num) {
  const arr = [];

  for (let i = 1; i <= num; i++) {
    const value =
      i % 15 === 0
        ? "FizzBuzz"
        : i % 3 === 0
          ? "Fizz"
          : i % 5 === 0
            ? "Buzz"
            : i;

    arr.push(value);
  }

  return arr;
}

module.exports = fizzBuzzArray;
