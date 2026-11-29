// ==================================================
// 601. Find the Most Frequent Element in an Array
// Question: Find the number that appears most frequently.
// Example: [4, 2, 4, 3, 2, 4, 5, 2, 4]
// Output: 4

const numbers601 = [4, 2, 4, 3, 2, 4, 5, 2, 4];

const frequency601 = numbers601.reduce((count, num) => {
  count[num] = (count[num] || 0) + 1;
  return count;
}, {});

const result601 = Object.keys(frequency601)
  .map(Number)
  .reduce((a, b) =>
    frequency601[a] > frequency601[b] ? a : b
  );

console.log(result601);


// ==================================================
// 602. Find the Sum of Numbers in an Object
// Question: Calculate the sum of all numeric values.
// Example: { a: 10, b: 20, c: 30, d: 40 }
// Output: 100

const scores602 = {
  a: 10,
  b: 20,
  c: 30,
  d: 40,
};

const result602 = Object.values(scores602).reduce(
  (sum, value) => sum + value,
  0
);

console.log(result602);


// ==================================================
// 603. Find the Difference Between Two Dates in Days
// Question: Calculate how many days exist between two dates.
// Example: "2026-01-01", "2026-01-11"
// Output: 10

const date603A = new Date("2026-01-01");
const date603B = new Date("2026-01-11");

const milliseconds603 = Math.abs(date603B - date603A);

const result603 = milliseconds603 / (1000 * 60 * 60 * 24);

console.log(result603);


// ==================================================
// 604. Find the Words That Have Exactly Five Characters
// Question: Return words containing exactly five characters.
// Example: ["apple", "banana", "grape", "mango", "orange"]
// Output: ["apple", "grape", "mango"]

const words604 = ["apple", "banana", "grape", "mango", "orange"];

const result604 = words604.filter((word) => word.length === 5);

console.log(result604);


// ==================================================
// 605. Convert an Object Into an Array of Key-Value Pairs
// Question: Convert every object property into an array.
// Example: { name: "Rahim", age: 25, city: "Dhaka" }
// Output: [["name", "Rahim"], ["age", 25], ["city", "Dhaka"]]

const user605 = {
  name: "Rahim",
  age: 25,
  city: "Dhaka",
};

const result605 = Object.entries(user605);

console.log(result605);


// ==================================================
// 606. Find the Second Smallest Unique Number
// Question: Find the second smallest distinct number.
// Example: [8, 3, 5, 3, 1, 9, 1, 4]
// Output: 3

const numbers606 = [8, 3, 5, 3, 1, 9, 1, 4];

const unique606 = [...new Set(numbers606)].sort((a, b) => a - b);

const result606 = unique606[1];

console.log(result606);


// ==================================================
// 607. Count the Number of Sentences
// Question: Count sentences ending with ., ! or ?.
// Example: "Hello! How are you? I am fine."
// Output: 3

const text607 = "Hello! How are you? I am fine.";

const result607 = (text607.match(/[.!?]+(?=\s|$)/g) || []).length;

console.log(result607);


// ==================================================
// 608. Find the Common Keys Between Two Objects
// Question: Return keys that exist in both objects.
// Example:
// { name: "Rahim", age: 25, city: "Dhaka" }
// { name: "Karim", age: 30, country: "Bangladesh" }
// Output: ["name", "age"]

const object608A = {
  name: "Rahim",
  age: 25,
  city: "Dhaka",
};

const object608B = {
  name: "Karim",
  age: 30,
  country: "Bangladesh",
};

const result608 = Object.keys(object608A).filter((key) =>
  Object.hasOwn(object608B, key)
);

console.log(result608);


// ==================================================
// 609. Find the Product of All Elements in a Matrix
// Question: Multiply every number from a nested array.
// Example: [[1, 2], [3, 4]]
// Output: 24

const matrix609 = [
  [1, 2],
  [3, 4],
];

const result609 = matrix609
  .flat()
  .reduce((product, num) => product * num, 1);

console.log(result609);


// ==================================================
// 610. Check Whether an Array Contains Consecutive Numbers
// Question: Check whether all unique numbers form a consecutive sequence.
// Example: [5, 3, 4, 2, 6]
// Output: true

const numbers610 = [5, 3, 4, 2, 6];

const unique610 = [...new Set(numbers610)].sort((a, b) => a - b);

const result610 = unique610.every(
  (num, index) => index === 0 || num === unique610[index - 1] + 1
);

console.log(result610);
