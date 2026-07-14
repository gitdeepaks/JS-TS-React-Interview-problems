function removeDuplicates(arr) {
  //   const uniqueArr = [];

  //   for (let i = 0; i < arr.length; i++) {
  //     if (!uniqueArr.includes(arr[i])) {
  //       uniqueArr.push(arr[i]);
  //     }
  //   }

  //   return uniqueArr;

  const uniqueArr = new Set(arr);

  return Array.from(uniqueArr);
}

module.exports = removeDuplicates;
