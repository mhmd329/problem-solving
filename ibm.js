const vmStockRevenue = (vmStock, m) => {
  let revenue = 0;
  for (let i = 0; i < m; i++) {
    let bigger = vmStock[0];
    let biggerIndex = 0;
    for (let j = 0; j < vmStock.length; j++) {
      const current = vmStock[j];
      if (current > bigger) {
        bigger = current;
        biggerIndex = j;
      }
    }
    vmStock[biggerIndex]--;
    revenue += bigger;
  }

  return revenue;
};
//
const vmStockRevenue = (vmStock, m) => {
  vmStock.sort((a, b) => b - a);
  let revenue = 0;
  let i = 0;
  let count = 1;
  while (m > 0) {
    const current = vmStock[i];
    const next = vmStock[i + 1];
    let batch = next !== undefined ? current - next : current;
    batch = current - next === 0 ? count++ : batch;
    batch = Math.min(batch, m);
    revenue += ((current + next) * batch * count) / 2;
    m -= batch;
    if (m > 0) {
      i++;
    }
  }

  return revenue;
};
vmStockRevenue([10, 10, 7, 7], 10);
//
function maximizeRentalRevenue(vmStock, m) {
  vmStock.sort((a, b) => b - a);

  let revenue = 0;
  let i = 0;

  while (m > 0) {
    let current = vmStock[i];
    let next = i + 1 < vmStock.length ? vmStock[i + 1] : 0;

    let count = i + 1;
    let levels = current - next;

    let customers = Math.min(m, count * levels);

    let fullLevels = Math.floor(customers / count);
    let remainder = customers % count;

    revenue += (count * (fullLevels * (2 * current - fullLevels + 1))) / 2;
    revenue += remainder * (current - fullLevels);

    m -= customers;

    if (m > 0) {
      i++;
    }
  }

  return revenue;
}
const arraysSimilar = (t, s) => {
  let tRebeat = {};
  let sRebeat = {};
  for (let i = 0; i < t.length; i++) {
    let currentStr = t[i];
    for (let j = 0; j < t.length; j++) {
      if (currentStr === t[j]) {
        tRebeat[currentStr] = (tRebeat[currentStr] || 0) + 1;
      }
    }
  }
  for (let i = 0; i < s.length; i++) {
    let currentStr = s[i];
    for (let j = 0; j < s.length; j++) {
      if (currentStr === s[j]) {
        sRebeat[currentStr] = (sRebeat[currentStr] || 0) + 1;
      }
    }
  }
  if (Math.abs(tRebeat[key] - sRebeat[key]) > 3) {
    return "NO";
  }

  return "YES";
};
const arraysSimilar = (t, s) => {
  let tRebeat = {};
  let sRebeat = {};

  for (let i = 0; i < t.length; i++) {
    let currentStr = t[i];

    tRebeat[currentStr] = (tRebeat[currentStr] || 0) + 1;
  }

  for (let i = 0; i < s.length; i++) {
    let currentStr = s[i];

    sRebeat[currentStr] = (sRebeat[currentStr] || 0) + 1;
  }

  for (let key in tRebeat) {
    if (tRebeat[key] - sRebeat[key] > 3) {
      tRebeat[key] = "YES";
    } else if (sRebeat[key] - tRebeat[key] > 3) {
      sRebeat[key] = "YES";
    }
  }
  console.log(tRebeat, sRebeat);

  return { tRebeat, sRebeat };
};

arraysSimilar("aabccccdeefffffggtt", "abbcccddeefeffefgggggtt");
