// const property = "firstname";
// const name = "Deepak Sankhyan";

// const user = {
//   name: "Road Developer",
//   age: 24,
//   isTotallyAwesome: true,
// };

let nums = {
  a: 100,
  b: 200,
  title: "My Nums",
};

function mulnyTwo(obj) {
  for (key in obj) {
    if (typeof obj[key] === "number") {
      obj[key] *= 2;
    }
  }
}

console.log(nums);
