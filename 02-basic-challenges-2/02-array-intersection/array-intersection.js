function arrayIntersection(arr1, arr2) {
  //   const instersectionArr = [];
  //   for (let i = 0; i < arr1.length; i++) {
  //     if (arr2.includes(arr1[i]) && !instersectionArr.includes(arr1[i])) {
  //       instersectionArr.push(arr1[i]);
  //     }
  //   }
  //   return instersectionArr;

  const set1 = new Set(arr1);

  const instersectionArr = [];

  for (let num of arr2) {
    if (set1.has(num)) {
      instersectionArr.push(num);
    }
  }
  return instersectionArr;
}

module.exports = arrayIntersection;
