//Map Polyfills
Array.prototype.myMap = function (cb) {
  let temp = [];

  for (let i = 0; i < this.length; i++) {
    temp.push(cb(this[i], i, this));
  }
  return temp;
};

const nums = [1, 2, 3, 4];

const multiplyThree = nums.myMap((num, index, arr) => num * 3 + index);

console.log(multiplyThree);

// Filter Polyfill
Array.prototype.myFilter = function (cb) {
  let temp = [];
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) temp.push(this[i]);
  }

  return temp;
};

const morethaNTwo = nums.myFilter((num, index, arr) => {
  return num > 2;
});

console.log(morethaNTwo);

// Reduce Polyfill

Array.prototype.myReduce = function (cb, initialValue) {
  var accumalator = initialValue;

  for (let i = 0; i < this.length; i++) {
    accumalator = accumalator ? cb(accumalator, this[i], i.this) : this[i];
  }

  return accumalator;
};

const sum = nums.myReduce((acc, currVal, index, arr) => {
  return acc + currVal;
}, 0);

console.log(sum);
