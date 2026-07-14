const nums = [1, 2, 3, 4];

const multiplyThree = nums.map((num, index, arr) => num * 3 + index);

console.log(multiplyThree);

// Filter
const morethaNTwo = nums.filter((num, index, arr) => {
  return num > 2;
});

console.log(morethaNTwo);

//reduce

const sum = nums.reduce((acc, currVal, index, arr) => {
  return acc + currVal;
}, 0);

console.log(sum);

let student = [
  { name: "Deepak", rollNumber: 31, marks: 80 },
  { name: "Jenny", rollNumber: 32, marks: 69 },
  { name: "Kaushal", rollNumber: 33, marks: 35 },
  { name: "Dilprit", rollNumber: 34, marks: 55 },
];

const details = student.filter((st) => st.marks > 60 && st.rollNumber > 33);

console.log(details);

const totalMarks = student.reduce((acc, currVal) => acc + currVal.marks, 0);

console.log(totalMarks);

const stMoreThanSixty = student.filter((s) => s.marks > 60).map((r) => r.name);

console.log(stMoreThanSixty);

const graceSt = student
  .map((s) => {
    if (s.marks < 60) {
      s.marks += 20;
    }

    return s;
  })
  .filter((s) => s.marks > 60)
  .reduce((ac, currVal) => ac + currVal.marks, 0);
console.log(graceSt);
