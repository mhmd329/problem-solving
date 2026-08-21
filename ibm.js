// const vmStockRevenue = (vmStock, m) => {
//   let revenue = 0;
//   for (let i = 0; i < m; i++) {
//     let bigger = vmStock[0];
//     let biggerIndex = 0;
//     for (let j = 0; j < vmStock.length; j++) {
//       const current = vmStock[j];
//       if (current > bigger) {
//         bigger = current;
//         biggerIndex = j;
//       }
//     }
//     vmStock[biggerIndex]--;
//     revenue += bigger;
//   }

//   return revenue;
// };
// const vmStockRevenue = (vmStock, m) => {
//   vmStock.sort((a, b) => b - a);
//   let revenue = 0;
//   let i = 0;
//   let count = 1;
//   while (m > 0) {
//     const current = vmStock[i];
//     const next = vmStock[i + 1];
//     let batch = next !== undefined ? current - next : current;
//     batch = current - next === 0 ? count++ : batch;
//     batch = Math.min(batch, m);
//     revenue += ((current + next) * batch * count) / 2;
//     m -= batch;
//     if (m > 0) {
//       i++;
//     }
//   }

//   return revenue;
// };
// vmStockRevenue([10, 10, 7, 7], 10);
// function maximizeRentalRevenue(vmStock, m) {
//   vmStock.sort((a, b) => b - a);

//   let revenue = 0;
//   let i = 0;

//   while (m > 0) {
//     let current = vmStock[i];
//     let next = i + 1 < vmStock.length ? vmStock[i + 1] : 0;

//     let count = i + 1;
//     let levels = current - next;

//     let customers = Math.min(m, count * levels);

//     let fullLevels = Math.floor(customers / count);
//     let remainder = customers % count;

//     revenue += (count * (fullLevels * (2 * current - fullLevels + 1))) / 2;
//     revenue += remainder * (current - fullLevels);

//     m -= customers;

//     if (m > 0) {
//       i++;
//     }
//   }

//   return revenue;
// }
const arraysSimilar = (t, s) => {
  let tCount = {};
  let sCount = {};

  // Count characters in t
  for (let i = 0; i < t.length; i++) {
    let char = t[i];
    tCount[char] = (tCount[char] || 0) + 1;
  }

  // Count characters in s
  for (let i = 0; i < s.length; i++) {
    let char = s[i];
    sCount[char] = (sCount[char] || 0) + 1;
  }

  // Check every character from a to z
  for (let i = 97; i <= 122; i++) {
    let char = String.fromCharCode(i);

    let tFrequency = tCount[char] || 0;
    let sFrequency = sCount[char] || 0;

    if (Math.abs(tFrequency - sFrequency) > 3) {
      return "No";
    }
  }

  return "Yes";
};
