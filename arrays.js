
function generateArray(length, min, max) {
  return Array.from({ length }, () =>
    Math.floor(Math.random() * (max - min + 1)) + min
  );
}

// Вивід масиву у форматі
function printArray(arr) {
  return arr
    .map((value, index) => `[елемент_${index + 1}_значення_${value}]`)
    .join(",\n");
}

//  Кількість і сума парних у діапазоні
function evenCountAndSum(arr, minRange, maxRange) {
  const filtered = arr.filter(
    (num) => num % 2 === 0 && num >= minRange && num <= maxRange
  );
  return {
    count: filtered.length,
    sum: filtered.reduce((a, b) => a + b, 0),
  };
}

//  Середнє та кількість більших за середнє
function avgAndGreater(arr) {
  const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
  const count = arr.filter((num) => num > avg).length;
  return { average: avg, countGreater: count };
}

//  Попарна сума
function pairwiseSum(arr1, arr2) {
  if (arr1.length !== arr2.length) throw new Error("Масиви різної довжини!");
  return arr1.map((num, i) => num + arr2[i]);
}

//  Конкатенація
function concatArrays(arr1, arr2) {
  return arr1.concat(arr2);
}

//  Swap min/max
function swapMinMax(arr) {
  const minIndex = arr.indexOf(Math.min(...arr));
  const maxIndex = arr.indexOf(Math.max(...arr));
  [arr[minIndex], arr[maxIndex]] = [arr[maxIndex], arr[minIndex]];
  return arr;
}

//  Поділ на додатні й від’ємні
function splitPositiveNegative(arr) {
  return {
    positive: arr.filter((n) => n > 0),
    negative: arr.filter((n) => n < 0),
  };
}

//  Видалити дублікати min і max
function removeMinMaxDuplicates(arr) {
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  let minFound = false;
  let maxFound = false;

  return arr.filter((num) => {
    if (num === min && !minFound) {
      minFound = true;
      return true;
    }
    if (num === min) return false;

    if (num === max && !maxFound) {
      maxFound = true;
      return true;
    }
    if (num === max) return false;

    return true;
  });
}

//  Елементи між середніми двох масивів
function elementsBetweenAverages(arr1, arr2) {
  const avg1 = arr1.reduce((a, b) => a + b, 0) / arr1.length;
  const avg2 = arr2.reduce((a, b) => a + b, 0) / arr2.length;
  const minAvg = Math.min(avg1, avg2);
  const maxAvg = Math.max(avg1, avg2);

  const merged = arr1.concat(arr2);
  const result = merged.filter((num) => num >= minAvg && num <= maxAvg);

  return {
    avg1,
    avg2,
    result,
  };
}

const arr1 = generateArray(10, -100, 100);
const arr2 = generateArray(10, -50, 50);

console.log("=== МАСИВ 1 ===");
console.log(printArray(arr1));

console.log("\n=== МАСИВ 2 ===");
console.log(printArray(arr2));

console.log("\n1. Парні в діапазоні [-50;50]:", evenCountAndSum(arr1, -50, 50));
console.log("\n2. Середнє та більші:", avgAndGreater(arr1));
console.log("\n3. Попарна сума:", pairwiseSum(arr1, arr2));
console.log("\n4. Конкатенація:", concatArrays(arr1, arr2));
console.log("\n5. Swap min/max:", swapMinMax([...arr1]));
console.log("\n6. Поділ на + і -:", splitPositiveNegative(arr1));
console.log("\n7. Без дублікатів min/max:", removeMinMaxDuplicates(arr1));
console.log("\n8. Елементи між середніми:", elementsBetweenAverages(arr1, arr2));
