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
  .reduce((a, b) => (frequency601[a] > frequency601[b] ? a : b));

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
  0,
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
  Object.hasOwn(object608B, key),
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

const result609 = matrix609.flat().reduce((product, num) => product * num, 1);

console.log(result609);

// ==================================================
// 610. Check Whether an Array Contains Consecutive Numbers
// Question: Check whether all unique numbers form a consecutive sequence.
// Example: [5, 3, 4, 2, 6]
// Output: true

const numbers610 = [5, 3, 4, 2, 6];

const unique610 = [...new Set(numbers610)].sort((a, b) => a - b);

const result610 = unique610.every(
  (num, index) => index === 0 || num === unique610[index - 1] + 1,
);

console.log(result610);

// ==================================================
// 611. Find the Second Largest Number
// Question: Find the second largest unique number.
// Example: [10, 5, 20, 8, 20, 15]
// Output: 15

const numbers611 = [10, 5, 20, 8, 20, 15];

const uniqueNumbers611 = [...new Set(numbers611)];
uniqueNumbers611.sort((a, b) => b - a);

console.log(uniqueNumbers611[1]);

// ==================================================
// 612. Remove Falsy Values from an Array
// Question: Remove all falsy values from an array.
// Example: [0, "Hello", false, 42, "", null, undefined, true]
// Output: ["Hello", 42, true]

const values612 = [0, "Hello", false, 42, "", null, undefined, true];

const result612 = values612.filter(Boolean);

console.log(result612);

// ==================================================
// 613. Find the Sum of Even Numbers
// Question: Calculate the sum of all even numbers.
// Example: [1, 2, 3, 4, 5, 6, 7, 8]
// Output: 20

const numbers613 = [1, 2, 3, 4, 5, 6, 7, 8];

const sum613 = numbers613
  .filter((num) => num % 2 === 0)
  .reduce((total, num) => total + num, 0);

console.log(sum613);

// ==================================================
// 614. Capitalize the First Letter of Each Word
// Question: Capitalize the first letter of every word.
// Example: "javascript is fun to learn"
// Output: "Javascript Is Fun To Learn"

const text614 = "javascript is fun to learn";

const result614 = text614
  .split(" ")
  .map((word) => word[0].toUpperCase() + word.slice(1))
  .join(" ");

console.log(result614);

// ==================================================
// 615. Count the Occurrences of a Character
// Question: Count how many times a character appears.
// Example: text = "javascript", target = "a"
// Output: 2

const text615 = "javascript";
const target615 = "a";

const count615 = text615.split("").filter((char) => char === target615).length;

console.log(count615);

// ==================================================
// 616. Check Whether Two Strings Are Anagrams
// Question: Check whether two strings contain the same characters.
// Example: "listen", "silent"
// Output: true

const strA616 = "listen";
const strB616 = "silent";

const normalize616 = (str) => str.toLowerCase().split("").sort().join("");

const result616 = normalize616(strA616) === normalize616(strB616);

console.log(result616);

// ==================================================
// 617. Find the Missing Number
// Question: Find the missing number from 1 to n.
// Example: [1, 2, 3, 5, 6]
// Output: 4

const numbers617 = [1, 2, 3, 5, 6];
const n617 = 6;

const expectedSum617 = (n617 * (n617 + 1)) / 2;
const actualSum617 = numbers617.reduce((sum, num) => sum + num, 0);

console.log(expectedSum617 - actualSum617);

// ==================================================
// 618. Flatten a Nested Array
// Question: Convert a nested array into a single-level array.
// Example: [1, [2, 3], [4, [5, 6]], 7]
// Output: [1, 2, 3, 4, 5, 6, 7]

const nested618 = [1, [2, 3], [4, [5, 6]], 7];

const result618 = nested618.flat(Infinity);

console.log(result618);

// ==================================================
// 619. Find Common Elements Between Two Arrays
// Question: Find elements that exist in both arrays.
// Example: [1, 2, 3, 4, 5], [3, 4, 5, 6, 7]
// Output: [3, 4, 5]

const arrayA619 = [1, 2, 3, 4, 5];
const arrayB619 = [3, 4, 5, 6, 7];

const result619 = arrayA619.filter((num) => arrayB619.includes(num));

console.log(result619);

// ==================================================
// 620. Find the Longest Word in a Sentence
// Question: Find the longest word in a sentence.
// Example: "JavaScript makes web development interesting"
// Output: "development"

const sentence620 = "JavaScript makes web development interesting";

const result620 = sentence620
  .split(" ")
  .reduce((longest, word) => (word.length > longest.length ? word : longest));

console.log(result620);

// ==================================================
// 621. Find the First Non-Repeating Character
// Question: Find the first character that appears only once.
// Example: "aabbcde"
// Output: "c"

const text621 = "aabbcde";

const result621 = text621
  .split("")
  .find((char) => text621.indexOf(char) === text621.lastIndexOf(char));

console.log(result621);

// ==================================================
// 622. Find the Difference Between Maximum and Minimum
// Question: Find the difference between the largest and smallest numbers.
// Example: [12, 5, 8, 20, 3]
// Output: 17

const numbers622 = [12, 5, 8, 20, 3];

const difference622 = Math.max(...numbers622) - Math.min(...numbers622);

console.log(difference622);

// ==================================================
// 623. Count Words in a Sentence
// Question: Count the total number of words in a sentence.
// Example: "JavaScript is easy to learn"
// Output: 5

const sentence623 = "JavaScript is easy to learn";

const wordCount623 = sentence623.trim().split(/\s+/).length;

console.log(wordCount623);

// ==================================================
// 624. Remove Duplicate Characters from a String
// Question: Remove repeated characters from a string.
// Example: "programming"
// Output: "progamin"

const text624 = "programming";

const result624 = [...new Set(text624)].join("");

console.log(result624);

// ==================================================
// 625. Find the Average of Array Elements
// Question: Calculate the average of all numbers in an array.
// Example: [10, 20, 30, 40, 50]
// Output: 30

const numbers625 = [10, 20, 30, 40, 50];

const average625 =
  numbers625.reduce((sum, num) => sum + num, 0) / numbers625.length;

console.log(average625);

// ==================================================
// 626. Check Whether an Array Is Sorted
// Question: Check whether an array is sorted in ascending order.
// Example: [1, 2, 3, 4, 5]
// Output: true

const numbers626 = [1, 2, 3, 4, 5];

const isSorted626 = numbers626.every(
  (num, index, array) => index === 0 || array[index - 1] <= num,
);

console.log(isSorted626);

// ==================================================
// 627. Find the Index of the Largest Number
// Question: Find the index of the largest number in an array.
// Example: [10, 25, 8, 40, 15]
// Output: 3

const numbers627 = [10, 25, 8, 40, 15];

const largestIndex627 = numbers627.indexOf(Math.max(...numbers627));

console.log(largestIndex627);

// ==================================================
// 628. Rotate an Array to the Right
// Question: Rotate an array to the right by one position.
// Example: [1, 2, 3, 4, 5]
// Output: [5, 1, 2, 3, 4]

const numbers628 = [1, 2, 3, 4, 5];

const result628 = [
  numbers628[numbers628.length - 1],
  ...numbers628.slice(0, -1),
];

console.log(result628);

// ==================================================
// 629. Check Whether a String Contains Only Digits
// Question: Check whether a string contains only numeric digits.
// Example: "123456"
// Output: true

const text629 = "123456";

const isOnlyDigits629 = /^\d+$/.test(text629);

console.log(isOnlyDigits629);

// ==================================================
// 630. Find the Product of Array Elements
// Question: Calculate the product of all numbers in an array.
// Example: [2, 3, 4, 5]
// Output: 120

const numbers630 = [2, 3, 4, 5];

const product630 = numbers630.reduce((product, num) => product * num, 1);

console.log(product630);

// ==================================================
// 631. Find the Most Frequent Element
// Question: Find the element that appears most frequently.
// Example: [1, 2, 2, 3, 2, 4, 3]
// Output: 2

const numbers631 = [1, 2, 2, 3, 2, 4, 3];

const frequency631 = numbers631.reduce((count, num) => {
  count[num] = (count[num] || 0) + 1;
  return count;
}, {});

const result631 = Object.keys(frequency631).reduce((a, b) =>
  frequency631[a] > frequency631[b] ? a : b,
);

console.log(Number(result631));

// ==================================================
// 632. Reverse Words in a Sentence
// Question: Reverse the order of words in a sentence.
// Example: "I love JavaScript"
// Output: "JavaScript love I"

const sentence632 = "I love JavaScript";

const result632 = sentence632.split(" ").reverse().join(" ");

console.log(result632);

// ==================================================
// 633. Find the Difference Between Two Arrays
// Question: Find elements that exist in the first array but not the second.
// Example: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [1, 2]

const arrayA633 = [1, 2, 3, 4];
const arrayB633 = [3, 4, 5, 6];

const result633 = arrayA633.filter((num) => !arrayB633.includes(num));

console.log(result633);

// ==================================================
// 634. Check Whether a Number Is a Perfect Square
// Question: Check whether a number is a perfect square.
// Example: 49
// Output: true

const number634 = 49;

const result634 = Number.isInteger(Math.sqrt(number634));

console.log(result634);

// ==================================================
// 635. Generate a Range of Numbers
// Question: Generate an array of numbers from start to end.
// Example: start = 3, end = 8
// Output: [3, 4, 5, 6, 7, 8]

const start635 = 3;
const end635 = 8;

const result635 = Array.from(
  { length: end635 - start635 + 1 },
  (_, index) => start635 + index,
);

console.log(result635);

// ==================================================
// 636. Find the Longest Common Prefix
// Question: Find the longest common prefix among strings.
// Example: ["flower", "flow", "flight"]
// Output: "fl"

const words636 = ["flower", "flow", "flight"];

const result636 = words636.reduce((prefix, word) => {
  while (!word.startsWith(prefix)) {
    prefix = prefix.slice(0, -1);
  }
  return prefix;
});

console.log(result636);

// ==================================================
// 637. Swap Two Variables Without a Temporary Variable
// Question: Swap two variable values using destructuring.
// Example: a = 10, b = 20
// Output: a = 20, b = 10

let a637 = 10;
let b637 = 20;

[a637, b637] = [b637, a637];

console.log(a637, b637);

// ==================================================
// 638. Find the Factorial of a Number
// Question: Calculate the factorial of a non-negative integer.
// Example: 5
// Output: 120

const number638 = 5;

const factorial638 = Array.from(
  { length: number638 },
  (_, index) => index + 1,
).reduce((product, num) => product * num, 1);

console.log(factorial638);

// ==================================================
// 639. Check Whether a String Starts With a Vowel
// Question: Check whether a string starts with a vowel.
// Example: "apple"
// Output: true

const text639 = "apple";

const result639 = /^[aeiou]/i.test(text639.trim());

console.log(result639);

// ==================================================
// 640. Group Numbers by Even and Odd
// Question: Separate an array into even and odd numbers.
// Example: [1, 2, 3, 4, 5, 6]
// Output: { even: [2, 4, 6], odd: [1, 3, 5] }

const numbers640 = [1, 2, 3, 4, 5, 6];

const result640 = numbers640.reduce(
  (groups, num) => {
    groups[num % 2 === 0 ? "even" : "odd"].push(num);
    return groups;
  },
  { even: [], odd: [] },
);

console.log(result640);

// ==================================================
// 641. Find the Second Smallest Number
// Question: Find the second smallest unique number.
// Example: [10, 5, 20, 8, 5, 15]
// Output: 8

const numbers641 = [10, 5, 20, 8, 5, 15];

const uniqueNumbers641 = [...new Set(numbers641)].sort((a, b) => a - b);

const result641 = uniqueNumbers641[1];

console.log(result641);

// ==================================================
// 642. Count Vowels in a String
// Question: Count the total number of vowels in a string.
// Example: "JavaScript Developer"
// Output: 7

const text642 = "JavaScript Developer";

const result642 = (text642.match(/[aeiou]/gi) || []).length;

console.log(result642);

// ==================================================
// 643. Find the Sum of Positive Numbers
// Question: Calculate the sum of all positive numbers.
// Example: [-5, 10, -2, 8, 0, 4]
// Output: 22

const numbers643 = [-5, 10, -2, 8, 0, 4];

const result643 = numbers643
  .filter((num) => num > 0)
  .reduce((sum, num) => sum + num, 0);

console.log(result643);

// ==================================================
// 644. Remove All Spaces from a String
// Question: Remove all whitespace characters from a string.
// Example: "JavaScript is awesome"
// Output: "JavaScriptisawesome"

const text644 = "JavaScript is awesome";

const result644 = text644.replace(/\s/g, "");

console.log(result644);

// ==================================================
// 645. Find the First Duplicate Number
// Question: Find the first number that appears more than once.
// Example: [1, 3, 4, 2, 3, 5, 1]
// Output: 3

const numbers645 = [1, 3, 4, 2, 3, 5, 1];

const seen645 = new Set();

const result645 = numbers645.find((num) => {
  if (seen645.has(num)) return true;

  seen645.add(num);
  return false;
});

console.log(result645);

// ==================================================
// 646. Check Whether a Number Is a Prime Number
// Question: Determine whether a number is prime.
// Example: 17
// Output: true

const number646 = 17;

const isPrime646 = (num) => {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }

  return true;
};

console.log(isPrime646(number646));

// ==================================================
// 647. Merge Two Arrays Without Duplicates
// Question: Merge two arrays and remove duplicate values.
// Example: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 3, 4, 5]

const arrayA647 = [1, 2, 3];
const arrayB647 = [3, 4, 5];

const result647 = [...new Set([...arrayA647, ...arrayB647])];

console.log(result647);

// ==================================================
// 648. Find the Number of Occurrences of Each Word
// Question: Count how many times each word appears.
// Example: "apple banana apple orange banana apple"
// Output: { apple: 3, banana: 2, orange: 1 }

const sentence648 = "apple banana apple orange banana apple";

const result648 = sentence648.split(" ").reduce((count, word) => {
  count[word] = (count[word] || 0) + 1;
  return count;
}, {});

console.log(result648);

// ==================================================
// 649. Convert Celsius to Fahrenheit
// Question: Convert a Celsius temperature into Fahrenheit.
// Example: 25
// Output: 77

const celsius649 = 25;

const fahrenheit649 = (celsius649 * 9) / 5 + 32;

console.log(fahrenheit649);

// ==================================================
// 650. Find the Intersection of Multiple Arrays
// Question: Find elements that exist in all three arrays.
// Example: [1, 2, 3, 4], [2, 3, 5], [3, 2, 6]
// Output: [2, 3]

const arrayA650 = [1, 2, 3, 4];
const arrayB650 = [2, 3, 5];
const arrayC650 = [3, 2, 6];

const result650 = arrayA650.filter(
  (num) => arrayB650.includes(num) && arrayC650.includes(num),
);

console.log(result650);

// ==================================================
// 651. Find the Largest Difference Between Two Elements
// Question: Find the difference between the largest and smallest numbers.
// Example: [4, 9, 2, 15, 7]
// Output: 13

const numbers651 = [4, 9, 2, 15, 7];

const result651 = Math.max(...numbers651) - Math.min(...numbers651);

console.log(result651);

// ==================================================
// 652. Convert an Array of Strings to Numbers
// Question: Convert every string in an array into a number.
// Example: ["10", "20", "30", "40"]
// Output: [10, 20, 30, 40]

const strings652 = ["10", "20", "30", "40"];

const result652 = strings652.map(Number);

console.log(result652);

// ==================================================
// 653. Find All Numbers Greater Than the Average
// Question: Return numbers greater than the array average.
// Example: [10, 20, 30, 40, 50]
// Output: [40, 50]

const numbers653 = [10, 20, 30, 40, 50];

const average653 =
  numbers653.reduce((sum, num) => sum + num, 0) / numbers653.length;

const result653 = numbers653.filter((num) => num > average653);

console.log(result653);

// ==================================================
// 654. Check Whether a String Is a Pangram
// Question: Check whether a sentence contains every English alphabet letter.
// Example: "The quick brown fox jumps over the lazy dog"
// Output: true

const sentence654 = "The quick brown fox jumps over the lazy dog";

const alphabet654 = new Set(sentence654.toLowerCase().match(/[a-z]/g));

const result654 = alphabet654.size === 26;

console.log(result654);

// ==================================================
// 655. Move All Zeros to the End
// Question: Move all zeros to the end while preserving other elements.
// Example: [0, 1, 0, 3, 12]
// Output: [1, 3, 12, 0, 0]

const numbers655 = [0, 1, 0, 3, 12];

const result655 = [
  ...numbers655.filter((num) => num !== 0),
  ...numbers655.filter((num) => num === 0),
];

console.log(result655);

// ==================================================
// 656. Find the Longest Consecutive Sequence
// Question: Find the length of the longest consecutive number sequence.
// Example: [100, 4, 200, 1, 3, 2]
// Output: 4 (Sequence: 1, 2, 3, 4)

const numbers656 = [100, 4, 200, 1, 3, 2];

const numberSet656 = new Set(numbers656);

let longest656 = 0;

for (const num of numberSet656) {
  if (!numberSet656.has(num - 1)) {
    let current656 = num;
    let length656 = 1;

    while (numberSet656.has(current656 + 1)) {
      current656++;
      length656++;
    }

    longest656 = Math.max(longest656, length656);
  }
}

console.log(longest656);

// ==================================================
// 657. Find the Difference Between Two Strings
// Question: Find the character that exists in the second string but not the first.
// Example: "abcd", "abcde"
// Output: "e"

const strA657 = "abcd";
const strB657 = "abcde";

const result657 = [...strB657].find((char) => !strA657.includes(char));

console.log(result657);

// ==================================================
// 658. Create an Object from Two Arrays
// Question: Use one array for keys and another for values.
// Example: ["name", "age", "city"], ["Rabbi", 29, "Dhaka"]
// Output: { name: "Rabbi", age: 29, city: "Dhaka" }

const keys658 = ["name", "age", "city"];
const values658 = ["Rabbi", 29, "Dhaka"];

const result658 = Object.fromEntries(
  keys658.map((key, index) => [key, values658[index]]),
);

console.log(result658);

// ==================================================
// 659. Find the Most Frequent Character
// Question: Find the character that appears most frequently.
// Example: "javascript"
// Output: "a"

const text659 = "javascript";

const frequency659 = [...text659].reduce((count, char) => {
  count[char] = (count[char] || 0) + 1;
  return count;
}, {});

const result659 = Object.keys(frequency659).reduce((a, b) =>
  frequency659[a] > frequency659[b] ? a : b,
);

console.log(result659);

// ==================================================
// 660. Rotate an Array by K Positions
// Question: Rotate an array to the right by K positions.
// Example: array = [1, 2, 3, 4, 5], k = 2
// Output: [4, 5, 1, 2, 3]

const numbers660 = [1, 2, 3, 4, 5];
const k660 = 2;

const rotation660 = k660 % numbers660.length;

const result660 = [
  ...numbers660.slice(-rotation660),
  ...numbers660.slice(0, -rotation660),
];

console.log(result660);

// ==================================================
// 661. Find the Pair with a Given Sum
// Question: Find two numbers whose sum equals the target.
// Example: numbers = [2, 7, 11, 15], target = 9
// Output: [2, 7]

const numbers661 = [2, 7, 11, 15];
const target661 = 9;

const seen661 = new Set();

const result661 = numbers661.find((num) => {
  const complement = target661 - num;

  if (seen661.has(complement)) return true;

  seen661.add(num);
  return false;
});

const pair661 =
  result661 !== undefined ? [target661 - result661, result661] : null;

console.log(pair661);

// ==================================================
// 662. Find the Difference Between Adjacent Elements
// Question: Calculate the difference between consecutive elements.
// Example: [10, 15, 8, 20]
// Output: [5, -7, 12]

const numbers662 = [10, 15, 8, 20];

const result662 = numbers662
  .slice(1)
  .map((num, index) => num - numbers662[index]);

console.log(result662);

// ==================================================
// 663. Convert an Array into Chunks
// Question: Divide an array into smaller arrays of a given size.
// Example: numbers = [1, 2, 3, 4, 5, 6, 7], size = 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

const numbers663 = [1, 2, 3, 4, 5, 6, 7];
const size663 = 3;

const result663 = [];

for (let i = 0; i < numbers663.length; i += size663) {
  result663.push(numbers663.slice(i, i + size663));
}

console.log(result663);

// ==================================================
// 664. Find the First Repeated Word
// Question: Find the first word that appears more than once.
// Example: "apple banana orange banana apple"
// Output: "banana"

const sentence664 = "apple banana orange banana apple";

const seen664 = new Set();

const result664 = sentence664.split(" ").find((word) => {
  if (seen664.has(word)) return true;

  seen664.add(word);
  return false;
});

console.log(result664);

// ==================================================
// 665. Find the Median of an Array
// Question: Find the middle value of a sorted array.
// Example: [7, 1, 3, 5, 9]
// Output: 5

const numbers665 = [7, 1, 3, 5, 9];

const sorted665 = [...numbers665].sort((a, b) => a - b);

const middle665 = Math.floor(sorted665.length / 2);

const result665 =
  sorted665.length % 2 === 0
    ? (sorted665[middle665 - 1] + sorted665[middle665]) / 2
    : sorted665[middle665];

console.log(result665);

// ==================================================
// 666. Check Whether Two Arrays Are Equal
// Question: Check whether two arrays contain the same elements in the same order.
// Example: [1, 2, 3], [1, 2, 3]
// Output: true

const arrayA666 = [1, 2, 3];
const arrayB666 = [1, 2, 3];

const result666 =
  arrayA666.length === arrayB666.length &&
  arrayA666.every((value, index) => value === arrayB666[index]);

console.log(result666);

// ==================================================
// 667. Find All Pairs with a Given Sum
// Question: Find all unique pairs whose sum equals the target.
// Example: numbers = [1, 2, 3, 4, 5], target = 6
// Output: [[1, 5], [2, 4]]

const numbers667 = [1, 2, 3, 4, 5];
const target667 = 6;

const seen667 = new Set();
const result667 = [];

for (const num of numbers667) {
  const complement = target667 - num;

  if (seen667.has(complement)) {
    result667.push([complement, num]);
  }

  seen667.add(num);
}

console.log(result667);

// ==================================================
// 668. Find the Longest Word Length
// Question: Find the length of the longest word in a sentence.
// Example: "I love programming in JavaScript"
// Output: 10

const sentence668 = "I love programming in JavaScript";

const result668 = sentence668
  .split(" ")
  .reduce((max, word) => Math.max(max, word.length), 0);

console.log(result668);

// ==================================================
// 669. Group Words by Their Length
// Question: Group words according to their character count.
// Example: ["cat", "dog", "apple", "bat", "banana"]
// Output: { 3: ["cat", "dog", "bat"], 5: ["apple"], 6: ["banana"] }

const words669 = ["cat", "dog", "apple", "bat", "banana"];

const result669 = words669.reduce((groups, word) => {
  const length = word.length;

  if (!groups[length]) {
    groups[length] = [];
  }

  groups[length].push(word);

  return groups;
}, {});

console.log(result669);

// ==================================================
// 670. Find the Maximum Sum of a Subarray
// Question: Find the maximum sum of a contiguous subarray.
// Example: [-2, 1, -3, 4, -1, 2, 1, -5, 4]
// Output: 6 (Subarray: [4, -1, 2, 1])

const numbers670 = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

let currentSum670 = numbers670[0];
let maxSum670 = numbers670[0];

for (let i = 1; i < numbers670.length; i++) {
  currentSum670 = Math.max(numbers670[i], currentSum670 + numbers670[i]);

  maxSum670 = Math.max(maxSum670, currentSum670);
}

console.log(maxSum670);

// ==================================================
// 671. Find the Missing Elements in an Array
// Question: Find all missing numbers between the minimum and maximum.
// Example: [1, 2, 4, 6]
// Output: [3, 5]

const numbers671 = [1, 2, 4, 6];

const result671 = [];

for (let i = Math.min(...numbers671); i <= Math.max(...numbers671); i++) {
  if (!numbers671.includes(i)) {
    result671.push(i);
  }
}

console.log(result671);

// ==================================================
// 672. Find the Sum of Digits
// Question: Calculate the sum of all digits in a number.
// Example: 12345
// Output: 15

const number672 = 12345;

const result672 = String(number672)
  .split("")
  .reduce((sum, digit) => sum + Number(digit), 0);

console.log(result672);

// ==================================================
// 673. Find the Power of a Number
// Question: Calculate a number raised to a given power.
// Example: base = 2, exponent = 5
// Output: 32

const base673 = 2;
const exponent673 = 5;

const result673 = Math.pow(base673, exponent673);

console.log(result673);

// ==================================================
// 674. Check Whether Two Strings Are Rotations
// Question: Check whether one string is a rotation of another.
// Example: "abcd", "cdab"
// Output: true

const strA674 = "abcd";
const strB674 = "cdab";

const result674 =
  strA674.length === strB674.length && (strA674 + strA674).includes(strB674);

console.log(result674);

// ==================================================
// 675. Find the First Element Greater Than a Target
// Question: Find the first number greater than the target.
// Example: numbers = [2, 5, 8, 12, 15], target = 7
// Output: 8

const numbers675 = [2, 5, 8, 12, 15];
const target675 = 7;

const result675 = numbers675.find((num) => num > target675);

console.log(result675);

// ==================================================
// 676. Count the Frequency of Each Number
// Question: Count how many times each number appears.
// Example: [1, 2, 2, 3, 1, 2]
// Output: { 1: 2, 2: 3, 3: 1 }

const numbers676 = [1, 2, 2, 3, 1, 2];

const result676 = numbers676.reduce((frequency, num) => {
  frequency[num] = (frequency[num] || 0) + 1;
  return frequency;
}, {});

console.log(result676);

// ==================================================
// 677. Find the Longest Palindromic Word
// Question: Find the longest word that reads the same forward and backward.
// Example: ["level", "hello", "radar", "world"]
// Output: "level" (first longest palindrome)

const words677 = ["level", "hello", "radar", "world"];

const isPalindrome677 = (word) => word === word.split("").reverse().join("");

const result677 = words677.reduce((longest, word) => {
  if (isPalindrome677(word) && word.length > longest.length) {
    return word;
  }

  return longest;
}, "");

console.log(result677);

// ==================================================
// 678. Find the Common Prefix of Two Strings
// Question: Find the longest common prefix between two strings.
// Example: "javascript", "java"
// Output: "java"

const strA678 = "javascript";
const strB678 = "java";

let result678 = "";

for (let i = 0; i < Math.min(strA678.length, strB678.length); i++) {
  if (strA678[i] !== strB678[i]) break;

  result678 += strA678[i];
}

console.log(result678);

// ==================================================
// 679. Remove Duplicates from an Array of Objects
// Question: Remove objects with duplicate IDs.
// Example: [{id: 1}, {id: 2}, {id: 1}, {id: 3}]
// Output: [{id: 1}, {id: 2}, {id: 3}]

const users679 = [
  { id: 1, name: "Rabbi" },
  { id: 2, name: "John" },
  { id: 1, name: "Rabbi Updated" },
  { id: 3, name: "Alex" },
];

const seen679 = new Set();

const result679 = users679.filter((user) => {
  if (seen679.has(user.id)) return false;

  seen679.add(user.id);
  return true;
});

console.log(result679);

// ==================================================
// 680. Find the Maximum Product of Two Numbers
// Question: Find the maximum product of any two numbers.
// Example: [-10, -3, 5, 6, 2]
// Output: 30

const numbers680 = [-10, -3, 5, 6, 2];

const sorted680 = [...numbers680].sort((a, b) => a - b);

const productA680 = sorted680[0] * sorted680[1];

const productB680 =
  sorted680[sorted680.length - 1] * sorted680[sorted680.length - 2];

const result680 = Math.max(productA680, productB680);

console.log(result680);

// ==================================================
// 681. Find the Smallest Positive Missing Number
// Question: Find the smallest missing positive integer.
// Example: [3, 4, -1, 1]
// Output: 2

const numbers681 = [3, 4, -1, 1];

const numberSet681 = new Set(numbers681);

let result681 = 1;

while (numberSet681.has(result681)) {
  result681++;
}

console.log(result681);

// ==================================================
// 682. Find the First Unique Number
// Question: Find the first number that appears only once.
// Example: [4, 5, 1, 2, 0, 4, 1, 2]
// Output: 5

const numbers682 = [4, 5, 1, 2, 0, 4, 1, 2];

const frequency682 = numbers682.reduce((count, num) => {
  count[num] = (count[num] || 0) + 1;
  return count;
}, {});

const result682 = numbers682.find((num) => frequency682[num] === 1);

console.log(result682);

// ==================================================
// 683. Find the Sum of Numbers in a Nested Array
// Question: Calculate the sum of all numbers in a nested array.
// Example: [1, [2, 3], [4, [5, 6]]]
// Output: 21

const numbers683 = [1, [2, 3], [4, [5, 6]]];

const result683 = numbers683.flat(Infinity).reduce((sum, num) => sum + num, 0);

console.log(result683);

// ==================================================
// 684. Check Whether an Object Is Empty
// Question: Check whether an object contains any own enumerable properties.
// Example: {}
// Output: true

const user684 = {};

const result684 = Object.keys(user684).length === 0;

console.log(result684);

// ==================================================
// 685. Find the Longest Substring Without Repeating Characters
// Question: Find the length of the longest substring without duplicate characters.
// Example: "abcabcbb"
// Output: 3 (Substring: "abc")

const text685 = "abcabcbb";

let left685 = 0;
let maxLength685 = 0;

const seen685 = new Set();

for (let right = 0; right < text685.length; right++) {
  while (seen685.has(text685[right])) {
    seen685.delete(text685[left]);
    left685++;
  }

  seen685.add(text685[right]);

  maxLength685 = Math.max(maxLength685, right - left685 + 1);
}

console.log(maxLength685);

// ==================================================
// 686. Sort an Array of Objects by Age
// Question: Sort users by age in ascending order.
// Example: [{name: "John", age: 30}, {name: "Alex", age: 20}]
// Output: [{name: "Alex", age: 20}, {name: "John", age: 30}]

const users686 = [
  { name: "John", age: 30 },
  { name: "Alex", age: 20 },
  { name: "Rabbi", age: 25 },
];

const result686 = [...users686].sort((a, b) => a.age - b.age);

console.log(result686);

// ==================================================
// 687. Find the Intersection of Two Arrays Without Duplicates
// Question: Find unique elements that exist in both arrays.
// Example: [1, 2, 2, 3, 4], [2, 2, 4, 5]
// Output: [2, 4]

const arrayA687 = [1, 2, 2, 3, 4];
const arrayB687 = [2, 2, 4, 5];

const result687 = [
  ...new Set(arrayA687.filter((num) => arrayB687.includes(num))),
];

console.log(result687);

// ==================================================
// 688. Convert a Sentence into Kebab Case
// Question: Convert a sentence into lowercase words separated by hyphens.
// Example: "JavaScript Is Very Powerful"
// Output: "javascript-is-very-powerful"

const text688 = "JavaScript Is Very Powerful";

const result688 = text688.trim().toLowerCase().split(/\s+/).join("-");

console.log(result688);

// ==================================================
// 689. Find the Maximum Consecutive Ones
// Question: Find the maximum number of consecutive 1s in an array.
// Example: [1, 1, 0, 1, 1, 1, 0, 1]
// Output: 3

const numbers689 = [1, 1, 0, 1, 1, 1, 0, 1];

let currentCount689 = 0;
let maxCount689 = 0;

for (const num of numbers689) {
  if (num === 1) {
    currentCount689++;
    maxCount689 = Math.max(maxCount689, currentCount689);
  } else {
    currentCount689 = 0;
  }
}

console.log(maxCount689);

// ==================================================
// 690. Find the Top K Largest Numbers
// Question: Find the K largest numbers in an array.
// Example: numbers = [3, 1, 5, 12, 2, 11], k = 3
// Output: [12, 11, 5]

const numbers690 = [3, 1, 5, 12, 2, 11];
const k690 = 3;

const result690 = [...numbers690].sort((a, b) => b - a).slice(0, k690);

console.log(result690);

// ==================================================
// 691. Find the Most Frequent Word
// Question: Find the word that appears most frequently in a sentence.
// Example: "apple banana apple orange banana apple"
// Output: "apple"

const sentence691 = "apple banana apple orange banana apple";

const words691 = sentence691.toLowerCase().split(/\s+/);

const frequency691 = words691.reduce((count, word) => {
  count[word] = (count[word] || 0) + 1;
  return count;
}, {});

const result691 = Object.keys(frequency691).reduce((a, b) =>
  frequency691[a] > frequency691[b] ? a : b,
);

console.log(result691);

// ==================================================
// 692. Find the Second Largest Unique Number
// Question: Find the second largest distinct number without sorting.
// Example: [10, 5, 20, 8, 20, 15]
// Output: 15

const numbers692 = [10, 5, 20, 8, 20, 15];

let largest692 = -Infinity;
let secondLargest692 = -Infinity;

for (const num of numbers692) {
  if (num > largest692) {
    secondLargest692 = largest692;
    largest692 = num;
  } else if (num > secondLargest692 && num < largest692) {
    secondLargest692 = num;
  }
}

const result692 = secondLargest692 === -Infinity ? null : secondLargest692;

console.log(result692);

// ==================================================
// 693. Find the Intersection of Three Arrays
// Question: Find unique elements that exist in all three arrays.
// Example: [1, 2, 3, 4], [2, 3, 5], [3, 2, 6]
// Output: [2, 3]

const arrayA693 = [1, 2, 3, 4];
const arrayB693 = [2, 3, 5];
const arrayC693 = [3, 2, 6];

const result693 = [
  ...new Set(
    arrayA693.filter(
      (num) => arrayB693.includes(num) && arrayC693.includes(num),
    ),
  ),
];

console.log(result693);

// ==================================================
// 694. Capitalize the First Letter of a String
// Question: Capitalize only the first letter of a string.
// Example: "javascript"
// Output: "Javascript"

const text694 = "javascript";

const result694 = text694.charAt(0).toUpperCase() + text694.slice(1);

console.log(result694);

// ==================================================
// 695. Calculate the Sum Using Recursion
// Question: Calculate the sum of numbers from 1 to n using recursion.
// Example: 5
// Output: 15

const number695 = 5;

function sum695(n) {
  if (n <= 0) return 0;

  return n + sum695(n - 1);
}

const result695 = sum695(number695);

console.log(result695);

// ==================================================
// 696. Find the Majority Element
// Question: Find the element that appears more than n / 2 times.
// Example: [2, 2, 1, 1, 2, 2, 2]
// Output: 2

const numbers696 = [2, 2, 1, 1, 2, 2, 2];

let candidate696 = null;
let count696 = 0;

for (const num of numbers696) {
  if (count696 === 0) {
    candidate696 = num;
  }

  count696 += num === candidate696 ? 1 : -1;
}

const frequency696 = numbers696.filter((num) => num === candidate696).length;

const result696 = frequency696 > numbers696.length / 2 ? candidate696 : null;

console.log(result696);

// ==================================================
// 697. Find the Longest Common Suffix
// Question: Find the longest common ending among multiple strings.
// Example: ["running", "jogging", "walking"]
// Output: "ing"

const words697 = ["running", "jogging", "walking"];

let result697 = "";

const shortest697 = Math.min(...words697.map((word) => word.length));

for (let i = 1; i <= shortest697; i++) {
  const suffix697 = words697[0].slice(-i);

  if (words697.every((word) => word.endsWith(suffix697))) {
    result697 = suffix697;
  } else {
    break;
  }
}

console.log(result697);

// ==================================================
// 698. Find the Missing Number Using XOR
// Question: Find the missing number from a sequence between 0 and n.
// Example: [3, 0, 1]
// Output: 2

const numbers698 = [3, 0, 1];

let result698 = numbers698.length;

for (let i = 0; i < numbers698.length; i++) {
  result698 ^= i ^ numbers698[i];
}

console.log(result698);

// ==================================================
// 699. Flatten an Array Without Using flat()
// Question: Convert a nested array into a single-level array using recursion.
// Example: [1, [2, [3, 4]], 5]
// Output: [1, 2, 3, 4, 5]

const nested699 = [1, [2, [3, 4]], 5];

function flatten699(array) {
  const result = [];

  for (const item of array) {
    if (Array.isArray(item)) {
      result.push(...flatten699(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

const result699 = flatten699(nested699);

console.log(result699);

// ==================================================
// 700. Find the Maximum Difference Between Two Elements
// Question: Find the maximum difference where the larger element
// appears after the smaller element.
// Example: [7, 1, 5, 3, 6, 4]
// Output: 5 (6 - 1)

const numbers700 = [7, 1, 5, 3, 6, 4];

let minValue700 = numbers700[0];
let maxDifference700 = -Infinity;

for (let i = 1; i < numbers700.length; i++) {
  maxDifference700 = Math.max(maxDifference700, numbers700[i] - minValue700);

  minValue700 = Math.min(minValue700, numbers700[i]);
}

const result700 = maxDifference700 > 0 ? maxDifference700 : null;

console.log(result700);

// ==================================================
// 701. Find the First Missing Positive Number
// Question: Find the smallest missing positive integer.
// Example: [1, 2, 0]
// Output: 3

const numbers701 = [1, 2, 0];

const numberSet701 = new Set(numbers701);

let result701 = 1;

while (numberSet701.has(result701)) {
  result701++;
}

console.log(result701);

// ==================================================
// 702. Find the Longest Word in an Array
// Question: Find the longest word from an array of strings.
// Example: ["HTML", "JavaScript", "React", "Next.js"]
// Output: "JavaScript"

const words702 = ["HTML", "JavaScript", "React", "Next.js"];

const result702 = words702.reduce((longest, word) =>
  word.length > longest.length ? word : longest,
);

console.log(result702);

// ==================================================
// 703. Find the Sum of Even and Odd Numbers Separately
// Question: Calculate the sum of even and odd numbers.
// Example: [1, 2, 3, 4, 5, 6]
// Output: { even: 12, odd: 9 }

const numbers703 = [1, 2, 3, 4, 5, 6];

const result703 = numbers703.reduce(
  (sums, num) => {
    if (num % 2 === 0) {
      sums.even += num;
    } else {
      sums.odd += num;
    }

    return sums;
  },
  { even: 0, odd: 0 },
);

console.log(result703);

// ==================================================
// 704. Check Whether a String Has Balanced Parentheses
// Question: Check whether all opening and closing parentheses match.
// Example: "(())()"
// Output: true

const text704 = "(())()";

let balance704 = 0;
let isBalanced704 = true;

for (const char of text704) {
  if (char === "(") {
    balance704++;
  } else if (char === ")") {
    balance704--;

    if (balance704 < 0) {
      isBalanced704 = false;
      break;
    }
  }
}

const result704 = isBalanced704 && balance704 === 0;

console.log(result704);

// ==================================================
// 705. Find the Cartesian Product of Two Arrays
// Question: Generate all possible pairs from two arrays.
// Example: [1, 2], ["a", "b"]
// Output: [[1, "a"], [1, "b"], [2, "a"], [2, "b"]]

const arrayA705 = [1, 2];
const arrayB705 = ["a", "b"];

const result705 = arrayA705.flatMap((a) => arrayB705.map((b) => [a, b]));

console.log(result705);

// ==================================================
// 706. Find the Longest Consecutive Repeating Character
// Question: Find the character with the longest consecutive repetition.
// Example: "aaabbccccdd"
// Output: { character: "c", count: 4 }

const text706 = "aaabbccccdd";

let currentChar706 = "";
let currentCount706 = 0;
let maxChar706 = "";
let maxCount706 = 0;

for (const char of text706) {
  if (char === currentChar706) {
    currentCount706++;
  } else {
    currentChar706 = char;
    currentCount706 = 1;
  }

  if (currentCount706 > maxCount706) {
    maxCount706 = currentCount706;
    maxChar706 = char;
  }
}

const result706 = {
  character: maxChar706,
  count: maxCount706,
};

console.log(result706);

// ==================================================
// 707. Group Objects by a Property
// Question: Group users according to their role.
// Example: [{name: "A", role: "admin"}, {name: "B", role: "user"}]
// Output: { admin: [...], user: [...] }

const users707 = [
  { name: "Rabbi", role: "admin" },
  { name: "John", role: "user" },
  { name: "Alex", role: "user" },
  { name: "David", role: "admin" },
];

const result707 = users707.reduce((groups, user) => {
  if (!groups[user.role]) {
    groups[user.role] = [];
  }

  groups[user.role].push(user);

  return groups;
}, {});

console.log(result707);

// ==================================================
// 708. Find the GCD of Two Numbers
// Question: Find the greatest common divisor using recursion.
// Example: 48, 18
// Output: 6

const numberA708 = 48;
const numberB708 = 18;

function gcd708(a, b) {
  if (b === 0) return a;

  return gcd708(b, a % b);
}

const result708 = gcd708(numberA708, numberB708);

console.log(result708);

// ==================================================
// 709. Find All Subarrays of an Array
// Question: Generate every possible non-empty contiguous subarray.
// Example: [1, 2, 3]
// Output: [[1], [1, 2], [1, 2, 3], [2], [2, 3], [3]]

const numbers709 = [1, 2, 3];

const result709 = [];

for (let start = 0; start < numbers709.length; start++) {
  for (let end = start + 1; end <= numbers709.length; end++) {
    result709.push(numbers709.slice(start, end));
  }
}

console.log(result709);

// ==================================================
// 710. Find the First Non-Repeating Word
// Question: Find the first word that appears exactly once.
// Example: ["apple", "banana", "apple", "orange", "banana", "grape"]
// Output: "orange"

const words710 = ["apple", "banana", "apple", "orange", "banana", "grape"];

const frequency710 = words710.reduce((count, word) => {
  count[word] = (count[word] || 0) + 1;
  return count;
}, {});

const result710 = words710.find((word) => frequency710[word] === 1);

console.log(result710);

// ==================================================
// 711. Find the First Pair with a Given Difference
// Question: Find two numbers whose absolute difference equals the target.
// Example: numbers = [1, 5, 3, 4, 2], target = 2
// Output: [1, 3]

const numbers711 = [1, 5, 3, 4, 2];
const target711 = 2;

const seen711 = new Set();
let result711 = null;

for (const num of numbers711) {
  if (seen711.has(num - target711) || seen711.has(num + target711)) {
    result711 = [num - target711, num].filter((value) => seen711.has(value));

    if (result711.length === 0) {
      result711 = [num, num + target711];
    }

    break;
  }

  seen711.add(num);
}

console.log(result711);

// ==================================================
// 712. Find the Length of the Longest Palindromic Substring
// Question: Find the length of the longest substring that is a palindrome.
// Example: "babad"
// Output: 3 ("bab" or "aba")

const text712 = "babad";

let maxLength712 = 0;

function expandAroundCenter712(left, right) {
  while (
    left >= 0 &&
    right < text712.length &&
    text712[left] === text712[right]
  ) {
    left--;
    right++;
  }

  return right - left - 1;
}

for (let i = 0; i < text712.length; i++) {
  const oddLength712 = expandAroundCenter712(i, i);
  const evenLength712 = expandAroundCenter712(i, i + 1);

  maxLength712 = Math.max(maxLength712, oddLength712, evenLength712);
}

console.log(maxLength712);

// ==================================================
// 713. Find the Product of All Elements Except Self
// Question: Create an array where each element is the product
// of all other elements without using division.
// Example: [1, 2, 3, 4]
// Output: [24, 12, 8, 6]

const numbers713 = [1, 2, 3, 4];

const result713 = Array(numbers713.length).fill(1);

let prefix713 = 1;

for (let i = 0; i < numbers713.length; i++) {
  result713[i] = prefix713;
  prefix713 *= numbers713[i];
}

let suffix713 = 1;

for (let i = numbers713.length - 1; i >= 0; i--) {
  result713[i] *= suffix713;
  suffix713 *= numbers713[i];
}

console.log(result713);

// ==================================================
// 714. Find the Duplicate Number
// Question: Find the duplicate number using Floyd's Cycle Detection.
// Example: [1, 3, 4, 2, 2]
// Output: 2

const numbers714 = [1, 3, 4, 2, 2];

let slow714 = numbers714[0];
let fast714 = numbers714[0];

do {
  slow714 = numbers714[slow714];
  fast714 = numbers714[numbers714[fast714]];
} while (slow714 !== fast714);

slow714 = numbers714[0];

while (slow714 !== fast714) {
  slow714 = numbers714[slow714];
  fast714 = numbers714[fast714];
}

const result714 = slow714;

console.log(result714);

// ==================================================
// 715. Find the Minimum Number of Coins
// Question: Find the minimum number of coins needed to make an amount.
// Example: coins = [1, 2, 5], amount = 11
// Output: 3 (5 + 5 + 1)

const coins715 = [1, 2, 5];
const amount715 = 11;

const dp715 = Array(amount715 + 1).fill(Infinity);
dp715[0] = 0;

for (const coin of coins715) {
  for (let i = coin; i <= amount715; i++) {
    dp715[i] = Math.min(dp715[i], dp715[i - coin] + 1);
  }
}

const result715 = dp715[amount715] === Infinity ? -1 : dp715[amount715];

console.log(result715);

// ==================================================
// 716. Find the Maximum Depth of a Nested Array
// Question: Find the maximum nesting depth of an array.
// Example: [1, [2, [3, [4]]]]
// Output: 4

const nested716 = [1, [2, [3, [4]]]];

function maxDepth716(array) {
  if (!Array.isArray(array) || array.length === 0) {
    return 0;
  }

  return (
    1 +
    Math.max(
      0,
      ...array.map((item) => (Array.isArray(item) ? maxDepth716(item) : 0)),
    )
  );
}

const result716 = maxDepth716(nested716);

console.log(result716);

// ==================================================
// 717. Check Whether Two Strings Are Isomorphic
// Question: Check whether characters in one string can be
// consistently mapped to characters in another string.
// Example: "egg", "add"
// Output: true

const strA717 = "egg";
const strB717 = "add";

function isIsomorphic717(str1, str2) {
  if (str1.length !== str2.length) return false;

  const mapA717 = new Map();
  const mapB717 = new Map();

  for (let i = 0; i < str1.length; i++) {
    const charA = str1[i];
    const charB = str2[i];

    if (
      (mapA717.has(charA) && mapA717.get(charA) !== charB) ||
      (mapB717.has(charB) && mapB717.get(charB) !== charA)
    ) {
      return false;
    }

    mapA717.set(charA, charB);
    mapB717.set(charB, charA);
  }

  return true;
}

const result717 = isIsomorphic717(strA717, strB717);

console.log(result717);

// ==================================================
// 718. Find the Longest Increasing Subsequence
// Question: Find the length of the longest strictly increasing subsequence.
// Example: [10, 9, 2, 5, 3, 7, 101, 18]
// Output: 4 (Subsequence: [2, 3, 7, 18])

const numbers718 = [10, 9, 2, 5, 3, 7, 101, 18];

const dp718 = Array(numbers718.length).fill(1);

for (let i = 0; i < numbers718.length; i++) {
  for (let j = 0; j < i; j++) {
    if (numbers718[i] > numbers718[j]) {
      dp718[i] = Math.max(dp718[i], dp718[j] + 1);
    }
  }
}

const result718 = Math.max(...dp718);

console.log(result718);

// ==================================================
// 719. Find the Minimum Size Subarray Sum
// Question: Find the minimum length of a contiguous subarray
// whose sum is greater than or equal to the target.
// Example: target = 7, numbers = [2, 3, 1, 2, 4, 3]
// Output: 2 (Subarray: [4, 3])

const target719 = 7;
const numbers719 = [2, 3, 1, 2, 4, 3];

let left719 = 0;
let sum719 = 0;
let minLength719 = Infinity;

for (let right = 0; right < numbers719.length; right++) {
  sum719 += numbers719[right];

  while (sum719 >= target719) {
    minLength719 = Math.min(minLength719, right - left719 + 1);

    sum719 -= numbers719[left719];
    left719++;
  }
}

const result719 = minLength719 === Infinity ? 0 : minLength719;

console.log(result719);

// ==================================================
// 720. Find the Maximum Area of Water Container
// Question: Find two lines that can hold the maximum amount of water.
// Example: [1, 8, 6, 2, 5, 4, 8, 3, 7]
// Output: 49

const heights720 = [1, 8, 6, 2, 5, 4, 8, 3, 7];

let left720 = 0;
let right720 = heights720.length - 1;
let maxArea720 = 0;

while (left720 < right720) {
  const width720 = right720 - left720;

  const height720 = Math.min(heights720[left720], heights720[right720]);

  const area720 = width720 * height720;

  maxArea720 = Math.max(maxArea720, area720);

  if (heights720[left720] < heights720[right720]) {
    left720++;
  } else {
    right720--;
  }
}

console.log(maxArea720);

// 721. Find the First Repeating Character
// Example: "programming"
// Expected Output: "r"

const findFirstRepeatingChar721 = (str721) => {
  const seen721 = new Set();

  for (const char721 of str721) {
    if (seen721.has(char721)) {
      return char721;
    }

    seen721.add(char721);
  }

  return null;
};

console.log(findFirstRepeatingChar721("programming")); // "r"

// 722. Find the Second Most Frequent Element
// Example: [1, 2, 2, 3, 3, 3, 4]
// Expected Output: 2

const findSecondMostFrequent722 = (numbers722) => {
  const frequency722 = {};

  for (const number722 of numbers722) {
    frequency722[number722] = (frequency722[number722] || 0) + 1;
  }

  const sorted722 = Object.entries(frequency722).sort(
    (a722, b722) => b722[1] - a722[1],
  );

  return sorted722.length < 2 ? null : Number(sorted722[1][0]);
};

console.log(findSecondMostFrequent722([1, 2, 2, 3, 3, 3, 4])); // 2

// 723. Check Whether Two Arrays Are Equal
// Example: [1, 2, 3], [3, 2, 1]
// Expected Output: true

const areArraysEqual723 = (arr1_723, arr2_723) => {
  if (arr1_723.length !== arr2_723.length) {
    return false;
  }

  const frequency723 = {};

  for (const value723 of arr1_723) {
    frequency723[value723] = (frequency723[value723] || 0) + 1;
  }

  for (const value723 of arr2_723) {
    if (!frequency723[value723]) {
      return false;
    }

    frequency723[value723]--;
  }

  return true;
};

console.log(areArraysEqual723([1, 2, 3], [3, 2, 1])); // true
console.log(areArraysEqual723([1, 2, 2], [1, 2, 3])); // false

// 724. Find the Longest Common Substring
// Example: "javascript", "typescript"
// Expected Output: "script"

const longestCommonSubstring724 = (str1_724, str2_724) => {
  let longest724 = "";

  for (let i724 = 0; i724 < str1_724.length; i724++) {
    for (let j724 = i724 + 1; j724 <= str1_724.length; j724++) {
      const substring724 = str1_724.slice(i724, j724);

      if (
        str2_724.includes(substring724) &&
        substring724.length > longest724.length
      ) {
        longest724 = substring724;
      }
    }
  }

  return longest724;
};

console.log(longestCommonSubstring724("javascript", "typescript")); // "script"

// 725. Move All Zeros to the End
// Example: [0, 1, 0, 3, 12]
// Expected Output: [1, 3, 12, 0, 0]

const moveZerosToEnd725 = (numbers725) => {
  const nonZeros725 = numbers725.filter((number725) => number725 !== 0);
  const zeroCount725 = numbers725.length - nonZeros725.length;

  return [...nonZeros725, ...Array(zeroCount725).fill(0)];
};

console.log(moveZerosToEnd725([0, 1, 0, 3, 12])); // [1, 3, 12, 0, 0]

// 726. Find All Pairs with a Given Sum
// Example: [1, 5, 7, -1, 5], target = 6
// Expected Output: [[1, 5], [7, -1], [1, 5]]

const findPairsWithSum726 = (numbers726, target726) => {
  const seen726 = new Set();
  const pairs726 = [];

  for (const number726 of numbers726) {
    const complement726 = target726 - number726;

    if (seen726.has(complement726)) {
      pairs726.push([complement726, number726]);
    }

    seen726.add(number726);
  }

  return pairs726;
};

console.log(findPairsWithSum726([1, 5, 7, -1, 5], 6));
// [[1, 5], [7, -1], [1, 5]]

// 727. Find the Longest Word in a Sentence
// Example: "I am learning JavaScript programming"
// Expected Output: "programming"

const findLongestWord727 = (sentence727) => {
  const words727 = sentence727.trim().split(/\s+/);
  let longest727 = "";

  for (const word727 of words727) {
    const cleaned727 = word727.replace(/[^\p{L}\p{N}]/gu, "");

    if (cleaned727.length > longest727.length) {
      longest727 = cleaned727;
    }
  }

  return longest727;
};

console.log(findLongestWord727("I am learning JavaScript programming"));
// "programming"

// 728. Rotate an Array to the Left by K Positions
// Example: [1, 2, 3, 4, 5], k = 2
// Expected Output: [3, 4, 5, 1, 2]

const rotateArrayLeft728 = (numbers728, k728) => {
  if (numbers728.length === 0) {
    return [];
  }

  const rotations728 =
    ((k728 % numbers728.length) + numbers728.length) % numbers728.length;

  return [
    ...numbers728.slice(rotations728),
    ...numbers728.slice(0, rotations728),
  ];
};

console.log(rotateArrayLeft728([1, 2, 3, 4, 5], 2));
// [3, 4, 5, 1, 2]

// 729. Find the Intersection of Two Arrays Including Duplicates
// Example: [1, 2, 2, 3], [2, 2, 4]
// Expected Output: [2, 2]

const intersectionWithDuplicates729 = (arr1_729, arr2_729) => {
  const frequency729 = {};
  const result729 = [];

  for (const number729 of arr1_729) {
    frequency729[number729] = (frequency729[number729] || 0) + 1;
  }

  for (const number729 of arr2_729) {
    if (frequency729[number729] > 0) {
      result729.push(number729);
      frequency729[number729]--;
    }
  }

  return result729;
};

console.log(intersectionWithDuplicates729([1, 2, 2, 3], [2, 2, 4])); // [2, 2]

// 730. Find the Maximum Sum of a Circular Subarray
// Example: [5, -3, 5]
// Expected Output: 10

const maxCircularSubarraySum730 = (numbers730) => {
  let total730 = 0;

  let currentMax730 = 0;
  let maxSum730 = -Infinity;

  let currentMin730 = 0;
  let minSum730 = Infinity;

  for (const number730 of numbers730) {
    total730 += number730;

    currentMax730 = Math.max(number730, currentMax730 + number730);
    maxSum730 = Math.max(maxSum730, currentMax730);

    currentMin730 = Math.min(number730, currentMin730 + number730);
    minSum730 = Math.min(minSum730, currentMin730);
  }

  if (maxSum730 < 0) {
    return maxSum730;
  }

  return Math.max(maxSum730, total730 - minSum730);
};

console.log(maxCircularSubarraySum730([5, -3, 5])); // 10
console.log(maxCircularSubarraySum730([-3, -2, -5])); // -2

// 731. Find the First Non-Repeating Character in a String
// Example: "aabbcdd"
// Expected Output: "c"

const firstNonRepeatingChar731 = (str731) => {
  const frequency731 = {};

  for (const char731 of str731) {
    frequency731[char731] = (frequency731[char731] || 0) + 1;
  }

  for (const char731 of str731) {
    if (frequency731[char731] === 1) {
      return char731;
    }
  }

  return null;
};

console.log(firstNonRepeatingChar731("aabbcdd")); // "c"

// 732. Find the Maximum Product of Three Numbers
// Example: [1, 10, -5, 1, -100]
// Expected Output: 5000

const maximumProductOfThree732 = (numbers732) => {
  const sorted732 = [...numbers732].sort((a732, b732) => a732 - b732);
  const length732 = sorted732.length;

  if (length732 < 3) {
    return null;
  }

  const productA732 =
    sorted732[length732 - 1] *
    sorted732[length732 - 2] *
    sorted732[length732 - 3];

  const productB732 = sorted732[0] * sorted732[1] * sorted732[length732 - 1];

  return Math.max(productA732, productB732);
};

console.log(maximumProductOfThree732([1, 10, -5, 1, -100])); // 5000

// 733. Check Whether a String Is a Rotation of Another String
// Example: "waterbottle", "erbottlewat"
// Expected Output: true

const isStringRotation733 = (str1_733, str2_733) => {
  if (str1_733.length !== str2_733.length) {
    return false;
  }

  return (str1_733 + str1_733).includes(str2_733);
};

console.log(isStringRotation733("waterbottle", "erbottlewat")); // true

// 734. Find the Missing Ranges in a Sorted Array
// Example: [0, 1, 3, 50, 75], lower = 0, upper = 99
// Expected Output: ["2", "4->49", "51->74", "76->99"]

const findMissingRanges734 = (numbers734, lower734, upper734) => {
  const result734 = [];
  let previous734 = lower734 - 1;

  for (let i734 = 0; i734 <= numbers734.length; i734++) {
    const current734 =
      i734 === numbers734.length ? upper734 + 1 : numbers734[i734];

    if (current734 - previous734 > 1) {
      const start734 = previous734 + 1;
      const end734 = current734 - 1;

      result734.push(
        start734 === end734 ? `${start734}` : `${start734}->${end734}`,
      );
    }

    previous734 = current734;
  }

  return result734;
};

console.log(findMissingRanges734([0, 1, 3, 50, 75], 0, 99));
// ["2", "4->49", "51->74", "76->99"]

// 735. Find the Minimum Difference Between Two Elements
// Example: [8, 1, 5, 12, 3]
// Expected Output: 2

const minimumDifference735 = (numbers735) => {
  if (numbers735.length < 2) {
    return null;
  }

  const sorted735 = [...numbers735].sort((a735, b735) => a735 - b735);
  let minimum735 = Infinity;

  for (let i735 = 1; i735 < sorted735.length; i735++) {
    const difference735 = sorted735[i735] - sorted735[i735 - 1];

    minimum735 = Math.min(minimum735, difference735);
  }

  return minimum735;
};

console.log(minimumDifference735([8, 1, 5, 12, 3])); // 2

// 736. Group Anagrams Together
// Example: ["eat", "tea", "tan", "ate", "nat", "bat"]
// Expected Output: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]

const groupAnagrams736 = (words736) => {
  const groups736 = {};

  for (const word736 of words736) {
    const key736 = word736.split("").sort().join("");

    if (!groups736[key736]) {
      groups736[key736] = [];
    }

    groups736[key736].push(word736);
  }

  return Object.values(groups736);
};

console.log(groupAnagrams736(["eat", "tea", "tan", "ate", "nat", "bat"]));
// [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]

// 737. Find the Longest Increasing Contiguous Subarray
// Example: [1, 2, 3, 2, 4, 5, 6, 1]
// Expected Output: [2, 4, 5, 6]

const longestIncreasingContiguous737 = (numbers737) => {
  if (numbers737.length === 0) {
    return [];
  }

  let current737 = [numbers737[0]];
  let longest737 = [numbers737[0]];

  for (let i737 = 1; i737 < numbers737.length; i737++) {
    if (numbers737[i737] > numbers737[i737 - 1]) {
      current737.push(numbers737[i737]);
    } else {
      current737 = [numbers737[i737]];
    }

    if (current737.length > longest737.length) {
      longest737 = [...current737];
    }
  }

  return longest737;
};

console.log(longestIncreasingContiguous737([1, 2, 3, 2, 4, 5, 6, 1]));
// [2, 4, 5, 6]

// 738. Find the Majority Element Using Hash Map
// Example: [2, 2, 1, 1, 2, 2, 2]
// Expected Output: 2

const findMajorityElement738 = (numbers738) => {
  const frequency738 = {};
  const threshold738 = Math.floor(numbers738.length / 2);

  for (const number738 of numbers738) {
    frequency738[number738] = (frequency738[number738] || 0) + 1;

    if (frequency738[number738] > threshold738) {
      return number738;
    }
  }

  return null;
};

console.log(findMajorityElement738([2, 2, 1, 1, 2, 2, 2])); // 2

// 739. Find the Maximum Depth of a Nested Object
// Example: { a: { b: { c: 1 } }, d: 2 }
// Expected Output: 3

const maximumObjectDepth739 = (object739) => {
  if (
    object739 === null ||
    typeof object739 !== "object" ||
    Array.isArray(object739)
  ) {
    return 0;
  }

  const depths739 = Object.values(object739).map((value739) =>
    maximumObjectDepth739(value739),
  );

  return 1 + Math.max(0, ...depths739);
};

console.log(maximumObjectDepth739({ a: { b: { c: 1 } }, d: 2 })); // 3

// 740. Find the Minimum Number of Jumps to Reach the End
// Example: [2, 3, 1, 1, 4]
// Expected Output: 2

const minimumJumps740 = (numbers740) => {
  const length740 = numbers740.length;

  if (length740 <= 1) {
    return 0;
  }

  let jumps740 = 0;
  let currentEnd740 = 0;
  let farthest740 = 0;

  for (let i740 = 0; i740 < length740 - 1; i740++) {
    if (i740 > farthest740) {
      return -1;
    }

    farthest740 = Math.max(farthest740, i740 + numbers740[i740]);

    if (i740 === currentEnd740) {
      if (farthest740 === currentEnd740) {
        return -1;
      }

      jumps740++;
      currentEnd740 = farthest740;

      if (currentEnd740 >= length740 - 1) {
        return jumps740;
      }
    }
  }

  return -1;
};

console.log(minimumJumps740([2, 3, 1, 1, 4])); // 2
console.log(minimumJumps740([3, 2, 1, 0, 4])); // -1

// 741. Find the First Duplicate Number
// Example: [2, 1, 3, 5, 3, 2]
// Expected Output: 3

const firstDuplicate741 = (numbers741) => {
  const seen741 = new Set();

  for (const number741 of numbers741) {
    if (seen741.has(number741)) {
      return number741;
    }

    seen741.add(number741);
  }

  return null;
};

console.log(firstDuplicate741([2, 1, 3, 5, 3, 2])); // 3

// 742. Find the Longest Word Without Repeating Characters
// Example: ["hello", "world", "javascript", "cat"]
// Expected Output: "world"

const longestUniqueWord742 = (words742) => {
  let longest742 = "";

  for (const word742 of words742) {
    const uniqueChars742 = new Set(word742);

    if (
      uniqueChars742.size === word742.length &&
      word742.length > longest742.length
    ) {
      longest742 = word742;
    }
  }

  return longest742;
};

console.log(longestUniqueWord742(["hello", "world", "javascript", "cat"]));
// "world"

// 743. Find the Difference Between Two Arrays
// Example: [1, 2, 3, 4], [3, 4, 5, 6]
// Expected Output: { onlyInFirst: [1, 2], onlyInSecond: [5, 6] }

const arrayDifference743 = (arr1_743, arr2_743) => {
  const set1_743 = new Set(arr1_743);
  const set2_743 = new Set(arr2_743);

  return {
    onlyInFirst: [...set1_743].filter((value743) => !set2_743.has(value743)),
    onlyInSecond: [...set2_743].filter((value743) => !set1_743.has(value743)),
  };
};

console.log(arrayDifference743([1, 2, 3, 4], [3, 4, 5, 6]));
// { onlyInFirst: [1, 2], onlyInSecond: [5, 6] }

// 744. Find the Longest Consecutive Sequence
// Example: [100, 4, 200, 1, 3, 2]
// Expected Output: 4

const longestConsecutiveSequence744 = (numbers744) => {
  const numberSet744 = new Set(numbers744);
  let longest744 = 0;

  for (const number744 of numberSet744) {
    if (!numberSet744.has(number744 - 1)) {
      let current744 = number744;
      let length744 = 1;

      while (numberSet744.has(current744 + 1)) {
        current744++;
        length744++;
      }

      longest744 = Math.max(longest744, length744);
    }
  }

  return longest744;
};

console.log(longestConsecutiveSequence744([100, 4, 200, 1, 3, 2]));
// 4

// 745. Check Whether a String Has All Unique Characters
// Example: "developer"
// Expected Output: false

const hasAllUniqueCharacters745 = (str745) => {
  return new Set(str745).size === str745.length;
};

console.log(hasAllUniqueCharacters745("developer")); // false
console.log(hasAllUniqueCharacters745("world")); // true

// 746. Find the Top K Frequent Numbers
// Example: [1, 1, 1, 2, 2, 3], k = 2
// Expected Output: [1, 2]

const topKFrequentNumbers746 = (numbers746, k746) => {
  const frequency746 = {};

  for (const number746 of numbers746) {
    frequency746[number746] = (frequency746[number746] || 0) + 1;
  }

  return Object.entries(frequency746)
    .sort((a746, b746) => {
      return b746[1] - a746[1] || Number(a746[0]) - Number(b746[0]);
    })
    .slice(0, k746)
    .map((entry746) => Number(entry746[0]));
};

console.log(topKFrequentNumbers746([1, 1, 1, 2, 2, 3], 2));
// [1, 2]

// 747. Find the Maximum Difference Between Two Elements
// The larger element must appear after the smaller element.
// Example: [7, 1, 5, 3, 6, 4]
// Expected Output: 5

const maximumDifference747 = (numbers747) => {
  if (numbers747.length < 2) {
    return null;
  }

  let minimum747 = numbers747[0];
  let maximum747 = -Infinity;

  for (let i747 = 1; i747 < numbers747.length; i747++) {
    maximum747 = Math.max(maximum747, numbers747[i747] - minimum747);
    minimum747 = Math.min(minimum747, numbers747[i747]);
  }

  return maximum747 > 0 ? maximum747 : -1;
};

console.log(maximumDifference747([7, 1, 5, 3, 6, 4])); // 5

// 748. Find the First Missing Positive Integer
// Example: [3, 4, -1, 1]
// Expected Output: 2

const firstMissingPositive748 = (numbers748) => {
  const numberSet748 = new Set(numbers748);

  let missing748 = 1;

  while (numberSet748.has(missing748)) {
    missing748++;
  }

  return missing748;
};

console.log(firstMissingPositive748([3, 4, -1, 1])); // 2

// 749. Merge Overlapping Intervals
// Example: [[1, 3], [2, 6], [8, 10], [9, 12]]
// Expected Output: [[1, 6], [8, 12]]

const mergeIntervals749 = (intervals749) => {
  if (intervals749.length === 0) {
    return [];
  }

  const sorted749 = intervals749
    .map((interval749) => [...interval749])
    .sort((a749, b749) => a749[0] - b749[0]);

  const merged749 = [sorted749[0]];

  for (let i749 = 1; i749 < sorted749.length; i749++) {
    const current749 = sorted749[i749];
    const last749 = merged749[merged749.length - 1];

    if (current749[0] <= last749[1]) {
      last749[1] = Math.max(last749[1], current749[1]);
    } else {
      merged749.push(current749);
    }
  }

  return merged749;
};

console.log(
  mergeIntervals749([
    [1, 3],
    [2, 6],
    [8, 10],
    [9, 12],
  ]),
);
// [[1, 6], [8, 12]]

// 750. Find the Maximum Subarray Sum of Size K
// Example: [2, 1, 5, 1, 3, 2], k = 3
// Expected Output: 9

const maximumSubarraySum750 = (numbers750, k750) => {
  if (k750 <= 0 || k750 > numbers750.length) {
    return null;
  }

  let currentSum750 = 0;

  for (let i750 = 0; i750 < k750; i750++) {
    currentSum750 += numbers750[i750];
  }

  let maximumSum750 = currentSum750;

  for (let i750 = k750; i750 < numbers750.length; i750++) {
    currentSum750 += numbers750[i750] - numbers750[i750 - k750];

    maximumSum750 = Math.max(maximumSum750, currentSum750);
  }

  return maximumSum750;
};

console.log(maximumSubarraySum750([2, 1, 5, 1, 3, 2], 3)); // 9

// 751. Find the Longest Subarray with Equal 0s and 1s
// Example: [0, 1, 0, 0, 1, 1, 0]
// Expected Output: 6
// Explanation: [1, 0, 0, 1, 1, 0] has equal 0s and 1s.

const longestEqualZeroOne751 = (numbers751) => {
  const firstSeen751 = new Map();
  firstSeen751.set(0, -1);

  let balance751 = 0;
  let maximumLength751 = 0;

  for (let i751 = 0; i751 < numbers751.length; i751++) {
    balance751 += numbers751[i751] === 1 ? 1 : -1;

    if (firstSeen751.has(balance751)) {
      maximumLength751 = Math.max(
        maximumLength751,
        i751 - firstSeen751.get(balance751),
      );
    } else {
      firstSeen751.set(balance751, i751);
    }
  }

  return maximumLength751;
};

console.log(longestEqualZeroOne751([0, 1, 0, 0, 1, 1, 0])); // 6

// 752. Find the Minimum Window Substring
// Example: str = "ADOBECODEBANC", target = "ABC"
// Expected Output: "BANC"

const minimumWindowSubstring752 = (str752, target752) => {
  if (target752.length === 0 || str752.length < target752.length) {
    return "";
  }

  const frequency752 = {};

  for (const char752 of target752) {
    frequency752[char752] = (frequency752[char752] || 0) + 1;
  }

  let left752 = 0;
  let required752 = target752.length;
  let minimumLength752 = Infinity;
  let start752 = 0;

  for (let right752 = 0; right752 < str752.length; right752++) {
    const rightChar752 = str752[right752];

    if (frequency752[rightChar752] > 0) {
      required752--;
    }

    frequency752[rightChar752] = (frequency752[rightChar752] || 0) - 1;

    while (required752 === 0) {
      const currentLength752 = right752 - left752 + 1;

      if (currentLength752 < minimumLength752) {
        minimumLength752 = currentLength752;
        start752 = left752;
      }

      const leftChar752 = str752[left752];

      frequency752[leftChar752]++;

      if (frequency752[leftChar752] > 0) {
        required752++;
      }

      left752++;
    }
  }

  return minimumLength752 === Infinity
    ? ""
    : str752.slice(start752, start752 + minimumLength752);
};

console.log(minimumWindowSubstring752("ADOBECODEBANC", "ABC")); // "BANC"

// 753. Find the Product of the Two Largest Distinct Numbers
// Example: [10, 5, 10, 8, 3]
// Expected Output: 80

const productOfTwoLargestDistinct753 = (numbers753) => {
  let largest753 = -Infinity;
  let secondLargest753 = -Infinity;

  for (const number753 of numbers753) {
    if (number753 > largest753) {
      secondLargest753 = largest753;
      largest753 = number753;
    } else if (number753 > secondLargest753 && number753 !== largest753) {
      secondLargest753 = number753;
    }
  }

  if (secondLargest753 === -Infinity) {
    return null;
  }

  return largest753 * secondLargest753;
};

console.log(productOfTwoLargestDistinct753([10, 5, 10, 8, 3])); // 80

// 754. Sort an Array of Objects by Multiple Properties
// Example: [
//   { name: "Rahim", age: 25 },
//   { name: "Karim", age: 20 },
//   { name: "Abir", age: 25 }
// ]
// Expected Output:
// [
//   { name: "Abir", age: 25 },
//   { name: "Rahim", age: 25 },
//   { name: "Karim", age: 20 }
// ]

const sortObjectsByMultipleProperties754 = (people754) => {
  return [...people754].sort((a754, b754) => {
    if (b754.age !== a754.age) {
      return b754.age - a754.age;
    }

    return a754.name.localeCompare(b754.name);
  });
};

console.log(
  sortObjectsByMultipleProperties754([
    { name: "Rahim", age: 25 },
    { name: "Karim", age: 20 },
    { name: "Abir", age: 25 },
  ]),
);

// 755. Find All Unique Triplets That Sum to Zero
// Example: [-1, 0, 1, 2, -1, -4]
// Expected Output: [[-1, -1, 2], [-1, 0, 1]]

const threeSum755 = (numbers755) => {
  const sorted755 = [...numbers755].sort((a755, b755) => a755 - b755);
  const result755 = [];

  for (let i755 = 0; i755 < sorted755.length - 2; i755++) {
    if (i755 > 0 && sorted755[i755] === sorted755[i755 - 1]) {
      continue;
    }

    let left755 = i755 + 1;
    let right755 = sorted755.length - 1;

    while (left755 < right755) {
      const sum755 = sorted755[i755] + sorted755[left755] + sorted755[right755];

      if (sum755 === 0) {
        result755.push([
          sorted755[i755],
          sorted755[left755],
          sorted755[right755],
        ]);

        left755++;
        right755--;

        while (
          left755 < right755 &&
          sorted755[left755] === sorted755[left755 - 1]
        ) {
          left755++;
        }

        while (
          left755 < right755 &&
          sorted755[right755] === sorted755[right755 + 1]
        ) {
          right755--;
        }
      } else if (sum755 < 0) {
        left755++;
      } else {
        right755--;
      }
    }
  }

  return result755;
};

console.log(threeSum755([-1, 0, 1, 2, -1, -4]));
// [[-1, -1, 2], [-1, 0, 1]]

// 756. Find the Longest Valid Parentheses Substring
// Example: "(()())"
// Expected Output: 6

const longestValidParentheses756 = (str756) => {
  const stack756 = [-1];
  let maximumLength756 = 0;

  for (let i756 = 0; i756 < str756.length; i756++) {
    if (str756[i756] === "(") {
      stack756.push(i756);
    } else {
      stack756.pop();

      if (stack756.length === 0) {
        stack756.push(i756);
      } else {
        maximumLength756 = Math.max(
          maximumLength756,
          i756 - stack756[stack756.length - 1],
        );
      }
    }
  }

  return maximumLength756;
};

console.log(longestValidParentheses756("(()())")); // 6
console.log(longestValidParentheses756(")()())")); // 4

// 757. Find the Maximum Profit from Multiple Stock Transactions
// Example: [7, 1, 5, 3, 6, 4]
// Expected Output: 7
// Explanation: Buy at 1, sell at 5, buy at 3, sell at 6.

const maximumStockProfit757 = (prices757) => {
  let profit757 = 0;

  for (let i757 = 1; i757 < prices757.length; i757++) {
    if (prices757[i757] > prices757[i757 - 1]) {
      profit757 += prices757[i757] - prices757[i757 - 1];
    }
  }

  return profit757;
};

console.log(maximumStockProfit757([7, 1, 5, 3, 6, 4])); // 7

// 758. Find the Kth Largest Element Without Sorting
// Example: [3, 2, 1, 5, 6, 4], k = 2
// Expected Output: 5

const kthLargestElement758 = (numbers758, k758) => {
  if (k758 < 1 || k758 > numbers758.length) {
    return null;
  }

  const heap758 = [];

  const swap758 = (i758, j758) => {
    [heap758[i758], heap758[j758]] = [heap758[j758], heap758[i758]];
  };

  const heapify758 = (index758) => {
    let largest758 = index758;
    const left758 = 2 * index758 + 1;
    const right758 = 2 * index758 + 2;

    if (left758 < heap758.length && heap758[left758] > heap758[largest758]) {
      largest758 = left758;
    }

    if (right758 < heap758.length && heap758[right758] > heap758[largest758]) {
      largest758 = right758;
    }

    if (largest758 !== index758) {
      swap758(index758, largest758);
      heapify758(largest758);
    }
  };

  for (const number758 of numbers758) {
    heap758.push(number758);

    let index758 = heap758.length - 1;

    while (index758 > 0) {
      const parent758 = Math.floor((index758 - 1) / 2);

      if (heap758[parent758] >= heap758[index758]) {
        break;
      }

      swap758(parent758, index758);
      index758 = parent758;
    }
  }

  for (let i758 = 1; i758 < k758; i758++) {
    heap758[0] = heap758.pop();
    heapify758(0);
  }

  return heap758[0];
};

console.log(kthLargestElement758([3, 2, 1, 5, 6, 4], 2)); // 5

// 759. Find the Number of Islands in a 2D Grid
// 1 represents land and 0 represents water.
// Example: [
//   [1, 1, 0],
//   [0, 1, 0],
//   [1, 0, 1]
// ]
// Expected Output: 3

const numberOfIslands759 = (grid759) => {
  if (grid759.length === 0) {
    return 0;
  }

  const rows759 = grid759.length;
  const cols759 = grid759[0].length;
  let islands759 = 0;

  const explore759 = (row759, col759) => {
    if (
      row759 < 0 ||
      col759 < 0 ||
      row759 >= rows759 ||
      col759 >= cols759 ||
      grid759[row759][col759] !== 1
    ) {
      return;
    }

    grid759[row759][col759] = 0;

    explore759(row759 - 1, col759);
    explore759(row759 + 1, col759);
    explore759(row759, col759 - 1);
    explore759(row759, col759 + 1);
  };

  for (let row759 = 0; row759 < rows759; row759++) {
    for (let col759 = 0; col759 < cols759; col759++) {
      if (grid759[row759][col759] === 1) {
        islands759++;
        explore759(row759, col759);
      }
    }
  }

  return islands759;
};

console.log(
  numberOfIslands759([
    [1, 1, 0],
    [0, 1, 0],
    [1, 0, 1],
  ]),
); // 3

// 760. Find the Minimum Path Sum in a Grid
// You can only move right or down.
// Example: [
//   [1, 3, 1],
//   [1, 5, 1],
//   [4, 2, 1]
// ]
// Expected Output: 7

const minimumPathSum760 = (grid760) => {
  if (grid760.length === 0 || grid760[0].length === 0) {
    return 0;
  }

  const rows760 = grid760.length;
  const cols760 = grid760[0].length;

  const dp760 = Array(cols760).fill(Infinity);
  dp760[0] = 0;

  for (let row760 = 0; row760 < rows760; row760++) {
    for (let col760 = 0; col760 < cols760; col760++) {
      if (col760 === 0) {
        dp760[col760] += grid760[row760][col760];
      } else {
        dp760[col760] =
          Math.min(dp760[col760], dp760[col760 - 1]) + grid760[row760][col760];
      }
    }
  }

  return dp760[cols760 - 1];
};

console.log(
  minimumPathSum760([
    [1, 3, 1],
    [1, 5, 1],
    [4, 2, 1],
  ]),
); // 7

// 761. Search for an Element in a Rotated Sorted Array
// Example: numbers = [4, 5, 6, 7, 0, 1, 2], target = 0
// Expected Output: 4
// Explanation: Target 0 is located at index 4.

const searchRotatedArray761 = (numbers761, target761) => {
  let left761 = 0;
  let right761 = numbers761.length - 1;

  while (left761 <= right761) {
    const middle761 = Math.floor((left761 + right761) / 2);

    if (numbers761[middle761] === target761) {
      return middle761;
    }

    if (numbers761[left761] <= numbers761[middle761]) {
      if (
        target761 >= numbers761[left761] &&
        target761 < numbers761[middle761]
      ) {
        right761 = middle761 - 1;
      } else {
        left761 = middle761 + 1;
      }
    } else {
      if (
        target761 > numbers761[middle761] &&
        target761 <= numbers761[right761]
      ) {
        left761 = middle761 + 1;
      } else {
        right761 = middle761 - 1;
      }
    }
  }

  return -1;
};

console.log(searchRotatedArray761([4, 5, 6, 7, 0, 1, 2], 0)); // 4
console.log(searchRotatedArray761([4, 5, 6, 7, 0, 1, 2], 3)); // -1

// 762. Generate All Possible Subsets of an Array
// Example: [1, 2]
// Expected Output: [[], [1], [1, 2], [2]]

const generateSubsets762 = (numbers762) => {
  const result762 = [];

  const backtrack762 = (index762, current762) => {
    if (index762 === numbers762.length) {
      result762.push([...current762]);
      return;
    }

    // Exclude the current element
    backtrack762(index762 + 1, current762);

    // Include the current element
    current762.push(numbers762[index762]);
    backtrack762(index762 + 1, current762);
    current762.pop();
  };

  backtrack762(0, []);

  return result762;
};

console.log(generateSubsets762([1, 2]));
// [[], [2], [1], [1, 2]]

// 763. Find the Number of Ways to Climb Stairs
// You can climb either 1 or 2 steps at a time.
// Example: n = 5
// Expected Output: 8

const countStairWays763 = (n763) => {
  if (n763 <= 0) {
    return n763 === 0 ? 1 : 0;
  }

  let previous763 = 1;
  let current763 = 1;

  for (let i763 = 2; i763 <= n763; i763++) {
    const next763 = previous763 + current763;

    previous763 = current763;
    current763 = next763;
  }

  return current763;
};

console.log(countStairWays763(5)); // 8

// 764. Find the Lowest Common Ancestor in a Binary Search Tree
// Example:
//       6
//      / \
//     2   8
//    / \ / \
//   0  4 7  9
//
// p = 2, q = 8
// Expected Output: 6

const lowestCommonAncestor764 = (root764, p764, q764) => {
  let current764 = root764;

  while (current764 !== null) {
    if (p764 < current764.value && q764 < current764.value) {
      current764 = current764.left;
    } else if (p764 > current764.value && q764 > current764.value) {
      current764 = current764.right;
    } else {
      return current764.value;
    }
  }

  return null;
};

const tree764 = {
  value: 6,
  left: {
    value: 2,
    left: { value: 0, left: null, right: null },
    right: { value: 4, left: null, right: null },
  },
  right: {
    value: 8,
    left: { value: 7, left: null, right: null },
    right: { value: 9, left: null, right: null },
  },
};

console.log(lowestCommonAncestor764(tree764, 2, 8)); // 6

// 765. Find All Permutations of an Array
// Example: [1, 2, 3]
// Expected Output: All 6 possible arrangements

const generatePermutations765 = (numbers765) => {
  const result765 = [];

  const backtrack765 = (current765, remaining765) => {
    if (remaining765.length === 0) {
      result765.push([...current765]);
      return;
    }

    for (let i765 = 0; i765 < remaining765.length; i765++) {
      const nextCurrent765 = [...current765, remaining765[i765]];

      const nextRemaining765 = [
        ...remaining765.slice(0, i765),
        ...remaining765.slice(i765 + 1),
      ];

      backtrack765(nextCurrent765, nextRemaining765);
    }
  };

  backtrack765([], numbers765);

  return result765;
};

console.log(generatePermutations765([1, 2, 3]));
// [
//   [1, 2, 3], [1, 3, 2],
//   [2, 1, 3], [2, 3, 1],
//   [3, 1, 2], [3, 2, 1]
// ]

// 766. Find the Shortest Path in an Unweighted Graph
// Example:
// graph = {
//   A: ["B", "C"],
//   B: ["A", "D"],
//   C: ["A", "D"],
//   D: ["B", "C", "E"],
//   E: ["D"]
// }
// start = "A", end = "E"
// Expected Output: ["A", "B", "D", "E"]

const shortestPath766 = (graph766, start766, end766) => {
  const queue766 = [[start766]];
  const visited766 = new Set([start766]);

  while (queue766.length > 0) {
    const path766 = queue766.shift();
    const current766 = path766[path766.length - 1];

    if (current766 === end766) {
      return path766;
    }

    for (const neighbor766 of graph766[current766] || []) {
      if (!visited766.has(neighbor766)) {
        visited766.add(neighbor766);
        queue766.push([...path766, neighbor766]);
      }
    }
  }

  return null;
};

const graph766 = {
  A: ["B", "C"],
  B: ["A", "D"],
  C: ["A", "D"],
  D: ["B", "C", "E"],
  E: ["D"],
};

console.log(shortestPath766(graph766, "A", "E"));
// ["A", "B", "D", "E"]

// 767. Check Whether a Binary Tree Is Height-Balanced
// A tree is balanced if the height difference between
// left and right subtrees is not greater than 1.
// Example:
//       1
//      / \
//     2   3
//    /
//   4
// Expected Output: true

const isBalancedTree767 = (root767) => {
  const getHeight767 = (node767) => {
    if (node767 === null) {
      return 0;
    }

    const leftHeight767 = getHeight767(node767.left);

    if (leftHeight767 === -1) {
      return -1;
    }

    const rightHeight767 = getHeight767(node767.right);

    if (rightHeight767 === -1) {
      return -1;
    }

    if (Math.abs(leftHeight767 - rightHeight767) > 1) {
      return -1;
    }

    return 1 + Math.max(leftHeight767, rightHeight767);
  };

  return getHeight767(root767) !== -1;
};

const tree767 = {
  value: 1,
  left: {
    value: 2,
    left: { value: 4, left: null, right: null },
    right: null,
  },
  right: { value: 3, left: null, right: null },
};

console.log(isBalancedTree767(tree767)); // true

// 768. Find the Minimum Number of Coins for a Target Amount
// Each coin can be used unlimited times.
// Example: coins = [1, 2, 5], amount = 11
// Expected Output: 3
// Explanation: 5 + 5 + 1 = 11

const minimumCoins768 = (coins768, amount768) => {
  const dp768 = Array(amount768 + 1).fill(Infinity);
  dp768[0] = 0;

  for (let current768 = 1; current768 <= amount768; current768++) {
    for (const coin768 of coins768) {
      if (coin768 <= current768) {
        dp768[current768] = Math.min(
          dp768[current768],
          dp768[current768 - coin768] + 1,
        );
      }
    }
  }

  return dp768[amount768] === Infinity ? -1 : dp768[amount768];
};

console.log(minimumCoins768([1, 2, 5], 11)); // 3

// 769. Find the Maximum Width of a Binary Tree
// Width means the maximum number of nodes at any level.
// Example:
//       1
//      / \
//     3   2
//    / \   \
//   5   3   9
// Expected Output: 3

const maximumTreeWidth769 = (root769) => {
  if (root769 === null) {
    return 0;
  }

  const queue769 = [root769];
  let maximumWidth769 = 0;

  while (queue769.length > 0) {
    const levelSize769 = queue769.length;
    maximumWidth769 = Math.max(maximumWidth769, levelSize769);

    for (let i769 = 0; i769 < levelSize769; i769++) {
      const node769 = queue769.shift();

      if (node769.left !== null) {
        queue769.push(node769.left);
      }

      if (node769.right !== null) {
        queue769.push(node769.right);
      }
    }
  }

  return maximumWidth769;
};

const tree769 = {
  value: 1,
  left: {
    value: 3,
    left: { value: 5, left: null, right: null },
    right: { value: 3, left: null, right: null },
  },
  right: {
    value: 2,
    left: null,
    right: { value: 9, left: null, right: null },
  },
};

console.log(maximumTreeWidth769(tree769)); // 3

// 770. Find the Longest Palindromic Subsequence
// Example: "bbbab"
// Expected Output: 4
// Explanation: "bbbb" is the longest palindromic subsequence.

const longestPalindromicSubsequence770 = (str770) => {
  const length770 = str770.length;

  if (length770 === 0) {
    return 0;
  }

  const dp770 = Array.from({ length: length770 }, () =>
    Array(length770).fill(0),
  );

  for (let i770 = length770 - 1; i770 >= 0; i770--) {
    dp770[i770][i770] = 1;

    for (let j770 = i770 + 1; j770 < length770; j770++) {
      if (str770[i770] === str770[j770]) {
        dp770[i770][j770] = 2 + dp770[i770 + 1][j770 - 1];
      } else {
        dp770[i770][j770] = Math.max(
          dp770[i770 + 1][j770],
          dp770[i770][j770 - 1],
        );
      }
    }
  }

  return dp770[0][length770 - 1];
};

console.log(longestPalindromicSubsequence770("bbbab")); // 4

// 771. Find the First Missing Number in a Sorted Array
// Example: [1, 2, 3, 5, 6]
// Expected Output: 4

const firstMissingSorted771 = (numbers771) => {
  let left771 = 0;
  let right771 = numbers771.length - 1;

  while (left771 <= right771) {
    const middle771 = Math.floor((left771 + right771) / 2);

    if (numbers771[middle771] === middle771 + 1) {
      left771 = middle771 + 1;
    } else {
      right771 = middle771 - 1;
    }
  }

  return left771 + 1;
};

console.log(firstMissingSorted771([1, 2, 3, 5, 6])); // 4

// 772. Convert a Roman Numeral to an Integer
// Example: "MCMXCIV"
// Expected Output: 1994

const romanToInteger772 = (roman772) => {
  const values772 = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let result772 = 0;

  for (let i772 = 0; i772 < roman772.length; i772++) {
    const current772 = values772[roman772[i772]];
    const next772 = values772[roman772[i772 + 1]] || 0;

    if (current772 < next772) {
      result772 -= current772;
    } else {
      result772 += current772;
    }
  }

  return result772;
};

console.log(romanToInteger772("MCMXCIV")); // 1994

// 773. Find the Maximum Sum of a Non-Adjacent Subsequence
// You cannot select two neighboring elements.
// Example: [2, 7, 9, 3, 1]
// Expected Output: 12
// Explanation: 2 + 9 + 1 = 12

const maximumNonAdjacentSum773 = (numbers773) => {
  let previousTwo773 = 0;
  let previousOne773 = 0;

  for (const number773 of numbers773) {
    const current773 = Math.max(previousOne773, previousTwo773 + number773);

    previousTwo773 = previousOne773;
    previousOne773 = current773;
  }

  return previousOne773;
};

console.log(maximumNonAdjacentSum773([2, 7, 9, 3, 1])); // 12

// 774. Find the Right Side View of a Binary Tree
// Example:
//       1
//      / \
//     2   3
//      \   \
//       5   4
// Expected Output: [1, 3, 4]

const rightSideView774 = (root774) => {
  if (root774 === null) {
    return [];
  }

  const queue774 = [root774];
  const result774 = [];

  while (queue774.length > 0) {
    const levelSize774 = queue774.length;

    for (let i774 = 0; i774 < levelSize774; i774++) {
      const node774 = queue774.shift();

      if (i774 === levelSize774 - 1) {
        result774.push(node774.value);
      }

      if (node774.left !== null) {
        queue774.push(node774.left);
      }

      if (node774.right !== null) {
        queue774.push(node774.right);
      }
    }
  }

  return result774;
};

const tree774 = {
  value: 1,
  left: {
    value: 2,
    left: null,
    right: { value: 5, left: null, right: null },
  },
  right: {
    value: 3,
    left: null,
    right: { value: 4, left: null, right: null },
  },
};

console.log(rightSideView774(tree774)); // [1, 3, 4]

// 775. Generate All Valid Combinations of N Pairs of Parentheses
// Example: n = 3
// Expected Output:
// ["((()))", "(()())", "(())()", "()(())", "()()()"]

const generateParentheses775 = (n775) => {
  const result775 = [];

  const backtrack775 = (current775, open775, close775) => {
    if (current775.length === n775 * 2) {
      result775.push(current775);
      return;
    }

    if (open775 < n775) {
      backtrack775(current775 + "(", open775 + 1, close775);
    }

    if (close775 < open775) {
      backtrack775(current775 + ")", open775, close775 + 1);
    }
  };

  backtrack775("", 0, 0);

  return result775;
};

console.log(generateParentheses775(3));
// ["((()))", "(()())", "(())()", "()(())", "()()()"]

// 776. Find the Diameter of a Binary Tree
// Diameter means the longest path between any two nodes.
// Example:
//       1
//      / \
//     2   3
//    / \
//   4   5
// Expected Output: 3
// Explanation: The longest path is 4 -> 2 -> 1 -> 3.

const diameterOfBinaryTree776 = (root776) => {
  let diameter776 = 0;

  const getHeight776 = (node776) => {
    if (node776 === null) {
      return 0;
    }

    const leftHeight776 = getHeight776(node776.left);
    const rightHeight776 = getHeight776(node776.right);

    diameter776 = Math.max(diameter776, leftHeight776 + rightHeight776);

    return 1 + Math.max(leftHeight776, rightHeight776);
  };

  getHeight776(root776);

  return diameter776;
};

const tree776 = {
  value: 1,
  left: {
    value: 2,
    left: { value: 4, left: null, right: null },
    right: { value: 5, left: null, right: null },
  },
  right: { value: 3, left: null, right: null },
};

console.log(diameterOfBinaryTree776(tree776)); // 3

// 777. Find the Number of Connected Components in an Undirected Graph
// Example:
// n = 5
// edges = [[0, 1], [1, 2], [3, 4]]
// Expected Output: 2

const countComponents777 = (n777, edges777) => {
  const graph777 = Array.from({ length: n777 }, () => []);

  for (const [nodeA777, nodeB777] of edges777) {
    graph777[nodeA777].push(nodeB777);
    graph777[nodeB777].push(nodeA777);
  }

  const visited777 = new Set();
  let components777 = 0;

  const dfs777 = (node777) => {
    visited777.add(node777);

    for (const neighbor777 of graph777[node777]) {
      if (!visited777.has(neighbor777)) {
        dfs777(neighbor777);
      }
    }
  };

  for (let i777 = 0; i777 < n777; i777++) {
    if (!visited777.has(i777)) {
      components777++;
      dfs777(i777);
    }
  }

  return components777;
};

console.log(
  countComponents777(5, [
    [0, 1],
    [1, 2],
    [3, 4],
  ]),
); // 2

// 778. Find the Longest Arithmetic Subsequence
// An arithmetic subsequence has a constant difference.
// Example: [3, 6, 9, 12]
// Expected Output: 4

const longestArithmeticSubsequence778 = (numbers778) => {
  const length778 = numbers778.length;

  if (length778 <= 2) {
    return length778;
  }

  const dp778 = Array.from({ length: length778 }, () => new Map());

  let maximum778 = 2;

  for (let i778 = 0; i778 < length778; i778++) {
    for (let j778 = 0; j778 < i778; j778++) {
      const difference778 = numbers778[i778] - numbers778[j778];

      const currentLength778 = (dp778[j778].get(difference778) || 1) + 1;

      dp778[i778].set(difference778, currentLength778);

      maximum778 = Math.max(maximum778, currentLength778);
    }
  }

  return maximum778;
};

console.log(longestArithmeticSubsequence778([3, 6, 9, 12])); // 4
console.log(longestArithmeticSubsequence778([9, 4, 7, 2, 10])); // 3

// 779. Find the Minimum Number of Deletions to Make Two Strings Equal
// Example: str1 = "sea", str2 = "eat"
// Expected Output: 2
// Explanation: Delete "s" from "sea" and "t" from "eat".

const minimumDeletionsToEqual779 = (str1_779, str2_779) => {
  const length1_779 = str1_779.length;
  const length2_779 = str2_779.length;

  const dp779 = Array.from({ length: length1_779 + 1 }, () =>
    Array(length2_779 + 1).fill(0),
  );

  for (let i779 = 1; i779 <= length1_779; i779++) {
    for (let j779 = 1; j779 <= length2_779; j779++) {
      if (str1_779[i779 - 1] === str2_779[j779 - 1]) {
        dp779[i779][j779] = dp779[i779 - 1][j779 - 1] + 1;
      } else {
        dp779[i779][j779] = Math.max(
          dp779[i779 - 1][j779],
          dp779[i779][j779 - 1],
        );
      }
    }
  }

  const longestCommonSubsequence779 = dp779[length1_779][length2_779];

  return length1_779 + length2_779 - 2 * longestCommonSubsequence779;
};

console.log(minimumDeletionsToEqual779("sea", "eat")); // 2

// 780. Find the Maximum Length of a Chain of Pairs
// A pair [a, b] can follow [c, d] if b < c.
// Example: [[1, 2], [2, 3], [3, 4]]
// Expected Output: 2

const maximumPairChain780 = (pairs780) => {
  const sorted780 = [...pairs780].sort((a780, b780) => a780[1] - b780[1]);

  let count780 = 0;
  let previousEnd780 = -Infinity;

  for (const pair780 of sorted780) {
    if (pair780[0] > previousEnd780) {
      count780++;
      previousEnd780 = pair780[1];
    }
  }

  return count780;
};

console.log(
  maximumPairChain780([
    [1, 2],
    [2, 3],
    [3, 4],
  ]),
); // 2

// 781. Find the Median of Two Sorted Arrays
// Example: [1, 3], [2]
// Expected Output: 2

const medianOfTwoSortedArrays781 = (arr1_781, arr2_781) => {
  const merged781 = [...arr1_781, ...arr2_781].sort(
    (a781, b781) => a781 - b781,
  );

  const middle781 = Math.floor(merged781.length / 2);

  if (merged781.length === 0) {
    return null;
  }

  if (merged781.length % 2 === 0) {
    return (merged781[middle781 - 1] + merged781[middle781]) / 2;
  }

  return merged781[middle781];
};

console.log(medianOfTwoSortedArrays781([1, 3], [2])); // 2
console.log(medianOfTwoSortedArrays781([1, 2], [3, 4])); // 2.5

// 782. Find the Next Greater Element for Every Array Element
// Example: [4, 5, 2, 10, 8]
// Expected Output: [5, 10, 10, -1, -1]

const nextGreaterElements782 = (numbers782) => {
  const result782 = Array(numbers782.length).fill(-1);
  const stack782 = [];

  for (let i782 = 0; i782 < numbers782.length; i782++) {
    while (
      stack782.length > 0 &&
      numbers782[i782] > numbers782[stack782[stack782.length - 1]]
    ) {
      const index782 = stack782.pop();
      result782[index782] = numbers782[i782];
    }

    stack782.push(i782);
  }

  return result782;
};

console.log(nextGreaterElements782([4, 5, 2, 10, 8]));
// [5, 10, 10, -1, -1]

// 783. Find the Maximum Rectangle Area in a Histogram
// Example: [2, 1, 5, 6, 2, 3]
// Expected Output: 10

const largestRectangleArea783 = (heights783) => {
  const stack783 = [];
  let maximumArea783 = 0;

  for (let i783 = 0; i783 <= heights783.length; i783++) {
    const currentHeight783 = i783 === heights783.length ? 0 : heights783[i783];

    while (
      stack783.length > 0 &&
      currentHeight783 < heights783[stack783[stack783.length - 1]]
    ) {
      const height783 = heights783[stack783.pop()];

      const width783 =
        stack783.length === 0 ? i783 : i783 - stack783[stack783.length - 1] - 1;

      maximumArea783 = Math.max(maximumArea783, height783 * width783);
    }

    stack783.push(i783);
  }

  return maximumArea783;
};

console.log(largestRectangleArea783([2, 1, 5, 6, 2, 3])); // 10

// 784. Find the Shortest Distance Between Two Words
// Example: ["practice", "makes", "perfect", "coding", "makes"]
// word1 = "coding", word2 = "practice"
// Expected Output: 3

const shortestWordDistance784 = (words784, word1_784, word2_784) => {
  let index1_784 = -1;
  let index2_784 = -1;
  let minimumDistance784 = Infinity;

  for (let i784 = 0; i784 < words784.length; i784++) {
    if (words784[i784] === word1_784) {
      index1_784 = i784;
    }

    if (words784[i784] === word2_784) {
      index2_784 = i784;
    }

    if (index1_784 !== -1 && index2_784 !== -1) {
      minimumDistance784 = Math.min(
        minimumDistance784,
        Math.abs(index1_784 - index2_784),
      );
    }
  }

  return minimumDistance784 === Infinity ? -1 : minimumDistance784;
};

console.log(
  shortestWordDistance784(
    ["practice", "makes", "perfect", "coding", "makes"],
    "coding",
    "practice",
  ),
); // 3

// 785. Find the Minimum Number of Platforms Required
// Example:
// arrivals = [900, 940, 950, 1100, 1500, 1800]
// departures = [910, 1200, 1120, 1130, 1900, 2000]
// Expected Output: 3

const minimumPlatforms785 = (arrivals785, departures785) => {
  if (arrivals785.length === 0) {
    return 0;
  }

  const sortedArrivals785 = [...arrivals785].sort((a785, b785) => a785 - b785);

  const sortedDepartures785 = [...departures785].sort(
    (a785, b785) => a785 - b785,
  );

  let arrivalIndex785 = 1;
  let departureIndex785 = 0;

  let platforms785 = 1;
  let maximumPlatforms785 = 1;

  while (arrivalIndex785 < sortedArrivals785.length) {
    if (
      sortedArrivals785[arrivalIndex785] <=
      sortedDepartures785[departureIndex785]
    ) {
      platforms785++;
      arrivalIndex785++;
    } else {
      platforms785--;
      departureIndex785++;
    }

    maximumPlatforms785 = Math.max(maximumPlatforms785, platforms785);
  }

  return maximumPlatforms785;
};

console.log(
  minimumPlatforms785(
    [900, 940, 950, 1100, 1500, 1800],
    [910, 1200, 1120, 1130, 1900, 2000],
  ),
); // 3

// 786. Find the Minimum Number of Refueling Stops
// Example:
// target = 100, startFuel = 10
// stations = [[10, 60], [20, 30], [30, 30], [60, 40]]
// Expected Output: 2

const minimumRefuelStops786 = (target786, startFuel786, stations786) => {
  const fuel786 = Array(stations786.length + 1).fill(0);
  fuel786[0] = startFuel786;

  for (let i786 = 0; i786 < stations786.length; i786++) {
    const [position786, capacity786] = stations786[i786];

    for (let stops786 = i786; stops786 >= 0; stops786--) {
      if (fuel786[stops786] >= position786) {
        fuel786[stops786 + 1] = Math.max(
          fuel786[stops786 + 1],
          fuel786[stops786] + capacity786,
        );
      }
    }
  }

  for (let stops786 = 0; stops786 < fuel786.length; stops786++) {
    if (fuel786[stops786] >= target786) {
      return stops786;
    }
  }

  return -1;
};

console.log(
  minimumRefuelStops786(100, 10, [
    [10, 60],
    [20, 30],
    [30, 30],
    [60, 40],
  ]),
); // 2

// 787. Find the Minimum Edit Distance Between Two Strings
// Operations allowed: Insert, Delete, Replace.
// Example: "horse", "ros"
// Expected Output: 3

const editDistance787 = (word1_787, word2_787) => {
  const rows787 = word1_787.length + 1;
  const cols787 = word2_787.length + 1;

  const dp787 = Array.from({ length: rows787 }, () => Array(cols787).fill(0));

  for (let i787 = 0; i787 < rows787; i787++) {
    dp787[i787][0] = i787;
  }

  for (let j787 = 0; j787 < cols787; j787++) {
    dp787[0][j787] = j787;
  }

  for (let i787 = 1; i787 < rows787; i787++) {
    for (let j787 = 1; j787 < cols787; j787++) {
      if (word1_787[i787 - 1] === word2_787[j787 - 1]) {
        dp787[i787][j787] = dp787[i787 - 1][j787 - 1];
      } else {
        dp787[i787][j787] =
          1 +
          Math.min(
            dp787[i787 - 1][j787], // Delete
            dp787[i787][j787 - 1], // Insert
            dp787[i787 - 1][j787 - 1], // Replace
          );
      }
    }
  }

  return dp787[rows787 - 1][cols787 - 1];
};

console.log(editDistance787("horse", "ros")); // 3

// 788. Find the Maximum Sum Rectangle in a 2D Matrix
// Example:
// [
//   [1, 2, -1],
//   [-3, 4, 5],
//   [2, -1, 3]
// ]
// Expected Output: 13

const maximumSumRectangle788 = (matrix788) => {
  if (matrix788.length === 0 || matrix788[0].length === 0) {
    return 0;
  }

  const rows788 = matrix788.length;
  const cols788 = matrix788[0].length;

  let maximumSum788 = -Infinity;

  for (let left788 = 0; left788 < cols788; left788++) {
    const rowSums788 = Array(rows788).fill(0);

    for (let right788 = left788; right788 < cols788; right788++) {
      for (let row788 = 0; row788 < rows788; row788++) {
        rowSums788[row788] += matrix788[row788][right788];
      }

      let currentSum788 = rowSums788[0];
      let bestSum788 = rowSums788[0];

      for (let row788 = 1; row788 < rows788; row788++) {
        currentSum788 = Math.max(
          rowSums788[row788],
          currentSum788 + rowSums788[row788],
        );

        bestSum788 = Math.max(bestSum788, currentSum788);
      }

      maximumSum788 = Math.max(maximumSum788, bestSum788);
    }
  }

  return maximumSum788;
};

console.log(
  maximumSumRectangle788([
    [1, 2, -1],
    [-3, 4, 5],
    [2, -1, 3],
  ]),
); // 13

// 789. Find the Lexicographically Smallest String After Removing K Characters
// Example: str = "cbacd", k = 2
// Expected Output: "acd"

const smallestStringAfterRemoving789 = (str789, k789) => {
  const stack789 = [];
  let remaining789 = k789;

  for (const char789 of str789) {
    while (
      remaining789 > 0 &&
      stack789.length > 0 &&
      stack789[stack789.length - 1] > char789
    ) {
      stack789.pop();
      remaining789--;
    }

    stack789.push(char789);
  }

  while (remaining789 > 0) {
    stack789.pop();
    remaining789--;
  }

  return stack789.join("");
};

console.log(smallestStringAfterRemoving789("cbacd", 2)); // "acd"

// 790. Find the Maximum XOR of Two Numbers in an Array
// Example: [3, 10, 5, 25, 2, 8]
// Expected Output: 28
// Explanation: 5 XOR 25 = 28

const maximumXOR790 = (numbers790) => {
  let maximum790 = 0;
  let mask790 = 0;

  for (let bit790 = 31; bit790 >= 0; bit790--) {
    mask790 |= 1 << bit790;

    const prefixes790 = new Set(
      numbers790.map((number790) => number790 & mask790),
    );

    const candidate790 = maximum790 | (1 << bit790);

    for (const prefix790 of prefixes790) {
      if (prefixes790.has(candidate790 ^ prefix790)) {
        maximum790 = candidate790;
        break;
      }
    }
  }

  return maximum790 >>> 0;
};

console.log(maximumXOR790([3, 10, 5, 25, 2, 8])); // 28

/* =====================================================
   JavaScript Daily Challenges: 791–800
   ===================================================== */

/* =====================================================
   Challenge 791: Implement a Trie (Prefix Tree)

   Description:
   একটি Trie data structure তৈরি করুন যেখানে তিনটি
   operation থাকবে:
   1. insert(word): নতুন word যোগ করবে।
   2. search(word): সম্পূর্ণ word আছে কি না দেখবে।
   3. startsWith(prefix): কোনো word নির্দিষ্ট prefix দিয়ে
      শুরু হয়েছে কি না দেখবে।

   Example:
   insert("apple")
   search("apple")     → true
   search("app")       → false
   startsWith("app")   → true
   ===================================================== */

class Trie791 {
  constructor() {
    this.children791 = {};
    this.isEnd791 = false;
  }

  insert(word791) {
    let current791 = this;

    for (const char791 of word791) {
      if (!current791.children791[char791]) {
        current791.children791[char791] = new Trie791();
      }

      current791 = current791.children791[char791];
    }

    current791.isEnd791 = true;
  }

  search(word791) {
    let current791 = this;

    for (const char791 of word791) {
      if (!current791.children791[char791]) {
        return false;
      }

      current791 = current791.children791[char791];
    }

    return current791.isEnd791;
  }

  startsWith(prefix791) {
    let current791 = this;

    for (const char791 of prefix791) {
      if (!current791.children791[char791]) {
        return false;
      }

      current791 = current791.children791[char791];
    }

    return true;
  }
}

const trie791 = new Trie791();

trie791.insert("apple");

console.log(trie791.search("apple")); // true
console.log(trie791.search("app")); // false
console.log(trie791.startsWith("app")); // true

/* =====================================================
   Challenge 792: Topological Sort

   Description:
   একটি Directed Acyclic Graph (DAG) দেওয়া আছে।
   Topological sorting ব্যবহার করে এমন একটি ordering
   তৈরি করুন যেখানে প্রতিটি node তার dependent node-এর
   আগে থাকবে।

   এখানে Kahn's Algorithm ব্যবহার করতে হবে।

   Example:
   Nodes = 4
   Edges = [[0,1], [0,2], [1,3], [2,3]]

   Expected Output:
   [0, 1, 2, 3]
   ===================================================== */

function topologicalSort792(nodes792, edges792) {
  const graph792 = Array.from({ length: nodes792 }, () => []);

  const indegree792 = Array(nodes792).fill(0);

  for (const [from792, to792] of edges792) {
    graph792[from792].push(to792);
    indegree792[to792]++;
  }

  const queue792 = [];

  for (let i792 = 0; i792 < nodes792; i792++) {
    if (indegree792[i792] === 0) {
      queue792.push(i792);
    }
  }

  const result792 = [];
  let front792 = 0;

  while (front792 < queue792.length) {
    const current792 = queue792[front792++];

    result792.push(current792);

    for (const neighbor792 of graph792[current792]) {
      indegree792[neighbor792]--;

      if (indegree792[neighbor792] === 0) {
        queue792.push(neighbor792);
      }
    }
  }

  // সব node process না হলে graph-এ cycle আছে।
  return result792.length === nodes792 ? result792 : [];
}

console.log(
  topologicalSort792(4, [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
  ]),
);

// Expected Output: [0, 1, 2, 3]

/* =====================================================
   Challenge 793: Check Whether a Graph Is Bipartite

   Description:
   একটি undirected graph দেওয়া আছে।
   Graph-টি দুইটি group-এ ভাগ করা সম্ভব কি না
   পরীক্ষা করুন, যেন একই group-এর দুটি node-এর মধ্যে
   কোনো edge না থাকে।

   BFS এবং two-coloring ব্যবহার করুন।

   Example:
   Graph = [
     [1, 3],
     [0, 2],
     [1, 3],
     [0, 2]
   ]

   Expected Output:
   true
   ===================================================== */

function isBipartite793(graph793) {
  const colors793 = Array(graph793.length).fill(-1);

  for (let start793 = 0; start793 < graph793.length; start793++) {
    if (colors793[start793] !== -1) {
      continue;
    }

    const queue793 = [start793];
    let front793 = 0;

    colors793[start793] = 0;

    while (front793 < queue793.length) {
      const current793 = queue793[front793++];

      for (const neighbor793 of graph793[current793]) {
        if (colors793[neighbor793] === -1) {
          colors793[neighbor793] = 1 - colors793[current793];
          queue793.push(neighbor793);
        } else if (colors793[neighbor793] === colors793[current793]) {
          return false;
        }
      }
    }
  }

  return true;
}

console.log(
  isBipartite793([
    [1, 3],
    [0, 2],
    [1, 3],
    [0, 2],
  ]),
);

// Expected Output: true

/* =====================================================
   Challenge 794: Kth Smallest Element in a Sorted Matrix

   Description:
   একটি matrix দেওয়া আছে যেখানে প্রতিটি row এবং column
   ascending order-এ sorted।

   Matrix-এর kth smallest element বের করুন।

   Binary search ব্যবহার করে সমাধান করুন।

   Example:
   Matrix = [
     [1, 5, 9],
     [10, 11, 13],
     [12, 13, 15]
   ]

   k = 8

   Expected Output:
   13
   ===================================================== */

function kthSmallest794(matrix794, k794) {
  const size794 = matrix794.length;

  if (size794 === 0 || k794 < 1 || k794 > size794 * size794) {
    return null;
  }

  let low794 = matrix794[0][0];
  let high794 = matrix794[size794 - 1][size794 - 1];

  while (low794 < high794) {
    const mid794 = Math.floor((low794 + high794) / 2);

    let count794 = 0;

    for (const row794 of matrix794) {
      let left794 = 0;
      let right794 = row794.length;

      // Row-তে mid-এর সমান বা ছোট element গণনা।
      while (left794 < right794) {
        const middle794 = Math.floor((left794 + right794) / 2);

        if (row794[middle794] <= mid794) {
          left794 = middle794 + 1;
        } else {
          right794 = middle794;
        }
      }

      count794 += left794;
    }

    if (count794 < k794) {
      low794 = mid794 + 1;
    } else {
      high794 = mid794;
    }
  }

  return low794;
}

console.log(
  kthSmallest794(
    [
      [1, 5, 9],
      [10, 11, 13],
      [12, 13, 15],
    ],
    8,
  ),
);

// Expected Output: 13

/* =====================================================
   Challenge 795: Count Distinct Subsequences

   Description:
   দুটি string দেওয়া আছে। প্রথম string থেকে character
   delete করে দ্বিতীয় string কতভাবে তৈরি করা যায়,
   তা বের করুন।

   Character-এর order পরিবর্তন করা যাবে না।

   Dynamic Programming ব্যবহার করুন।

   Example:
   Source = "rabbbit"
   Target = "rabbit"

   Expected Output:
   3
   ===================================================== */

function countSubsequences795(source795, target795) {
  const dp795 = Array(target795.length + 1).fill(0);

  dp795[0] = 1;

  for (const char795 of source795) {
    for (let j795 = target795.length; j795 >= 1; j795--) {
      if (char795 === target795[j795 - 1]) {
        dp795[j795] += dp795[j795 - 1];
      }
    }
  }

  return dp795[target795.length];
}

console.log(countSubsequences795("rabbbit", "rabbit"));

// Expected Output: 3

/* =====================================================
   Challenge 796: Decode Ways

   Description:
   একটি numeric string দেওয়া আছে।
   নিচের mapping অনুযায়ী কতভাবে decode করা যায় বের করুন:

   A = 1, B = 2, C = 3 ... Z = 26

   Dynamic Programming ব্যবহার করুন।

   Example:
   Input = "226"

   Possible decodings:
   2 2 6   → BBF
   22 6    → VF
   2 26    → BZ

   Expected Output:
   3
   ===================================================== */

function decodeWays796(number796) {
  if (number796.length === 0 || number796[0] === "0") {
    return 0;
  }

  const dp796 = Array(number796.length + 1).fill(0);

  dp796[0] = 1;
  dp796[1] = 1;

  for (let i796 = 2; i796 <= number796.length; i796++) {
    const oneDigit796 = Number(number796.slice(i796 - 1, i796));

    const twoDigits796 = Number(number796.slice(i796 - 2, i796));

    if (oneDigit796 >= 1 && oneDigit796 <= 9) {
      dp796[i796] += dp796[i796 - 1];
    }

    if (twoDigits796 >= 10 && twoDigits796 <= 26) {
      dp796[i796] += dp796[i796 - 2];
    }
  }

  return dp796[number796.length];
}

console.log(decodeWays796("226")); // 3
console.log(decodeWays796("06")); // 0

// Expected Output:
// 3
// 0

/* =====================================================
   Challenge 797: Minimum Window Subsequence

   Description:
   দুটি string S এবং T দেওয়া আছে।
   S-এর মধ্যে এমন সবচেয়ে ছোট substring খুঁজুন,
   যেখানে T-এর সব character একই order-এ থাকবে।

   Character পাশাপাশি থাকা বাধ্যতামূলক নয়।

   Example:
   S = "abcdebdde"
   T = "bde"

   Expected Output:
   "bcde"
   ===================================================== */

function minimumWindowSubsequence797(s797, t797) {
  let start797 = 0;
  let minLength797 = Infinity;
  let minStart797 = -1;

  while (start797 < s797.length) {
    let i797 = start797;
    let j797 = 0;

    // সামনে গিয়ে T-এর সব character match করুন।
    while (i797 < s797.length && j797 < t797.length) {
      if (s797[i797] === t797[j797]) {
        j797++;
      }

      i797++;
    }

    // সম্পূর্ণ subsequence পাওয়া যায়নি।
    if (j797 !== t797.length) {
      break;
    }

    const end797 = i797 - 1;

    // পেছন থেকে ছোট window বের করুন।
    j797 = t797.length - 1;
    i797 = end797;

    while (i797 >= start797) {
      if (s797[i797] === t797[j797]) {
        j797--;
      }

      if (j797 < 0) {
        break;
      }

      i797--;
    }

    const currentStart797 = i797;
    const currentLength797 = end797 - currentStart797 + 1;

    if (currentLength797 < minLength797) {
      minLength797 = currentLength797;
      minStart797 = currentStart797;
    }

    start797 = currentStart797 + 1;
  }

  return minStart797 === -1
    ? ""
    : s797.slice(minStart797, minStart797 + minLength797);
}

console.log(minimumWindowSubsequence797("abcdebdde", "bde"));

// Expected Output: "bcde"

/* =====================================================
   Challenge 798: Serialize and Deserialize Binary Tree

   Description:
   একটি binary tree-কে string-এ convert করুন।
   আবার সেই string থেকে original binary tree তৈরি করুন।

   Serialize করার সময় preorder traversal এবং "#"
   দিয়ে null node নির্দেশ করুন।

   Example Tree:

          1
         / \
        2   3
           / \
          4   5

   Expected Serialized Output:
   "1,2,#,#,3,4,#,#,5,#,#"

   Deserialize করলে একই tree ফিরে পাওয়া যাবে।
   ===================================================== */

function serialize798(root798) {
  const values798 = [];

  function traverse798(node798) {
    if (node798 === null) {
      values798.push("#");
      return;
    }

    values798.push(node798.value);

    traverse798(node798.left);
    traverse798(node798.right);
  }

  traverse798(root798);

  return values798.join(",");
}

function deserialize798(data798) {
  const values798 = data798.split(",");
  let index798 = 0;

  function build798() {
    const value798 = values798[index798++];

    if (value798 === "#") {
      return null;
    }

    const node798 = {
      value: Number(value798),
      left: null,
      right: null,
    };

    node798.left = build798();
    node798.right = build798();

    return node798;
  }

  return build798();
}

const tree798 = {
  value: 1,
  left: {
    value: 2,
    left: null,
    right: null,
  },
  right: {
    value: 3,
    left: {
      value: 4,
      left: null,
      right: null,
    },
    right: {
      value: 5,
      left: null,
      right: null,
    },
  },
};

const serialized798 = serialize798(tree798);
const restored798 = deserialize798(serialized798);

console.log(serialized798);
// Expected: "1,2,#,#,3,4,#,#,5,#,#"

console.log(restored798.value);
// Expected: 1

console.log(restored798.right.left.value);
// Expected: 4

/* =====================================================
   Challenge 799: Implement an LRU Cache

   Description:
   একটি LRU (Least Recently Used) Cache তৈরি করুন।

   দুটি method থাকবে:

   get(key):
   - Key পাওয়া গেলে তার value return করবে।
   - Key না পাওয়া গেলে -1 return করবে।
   - ব্যবহৃত key-টি most recently used হবে।

   put(key, value):
   - নতুন key/value যোগ করবে।
   - Capacity অতিক্রম করলে least recently used
     key remove করবে।

   JavaScript Map ব্যবহার করুন।

   Example:
   Capacity = 2

   put(1, 1)
   put(2, 2)
   get(1)    → 1
   put(3, 3) → key 2 removed
   get(2)    → -1
   put(4, 4) → key 1 removed
   get(1)    → -1
   get(3)    → 3
   get(4)    → 4

   Expected Output:
   [1, -1, -1, 3, 4]
   ===================================================== */

class LRUCache799 {
  constructor(capacity799) {
    this.capacity799 = capacity799;
    this.cache799 = new Map();
  }

  get(key799) {
    if (!this.cache799.has(key799)) {
      return -1;
    }

    const value799 = this.cache799.get(key799);

    // Key-টি শেষে নিয়ে গিয়ে recently used হিসেবে রাখুন।
    this.cache799.delete(key799);
    this.cache799.set(key799, value799);

    return value799;
  }

  put(key799, value799) {
    if (this.cache799.has(key799)) {
      this.cache799.delete(key799);
    }

    this.cache799.set(key799, value799);

    if (this.cache799.size > this.capacity799) {
      const oldestKey799 = this.cache799.keys().next().value;

      this.cache799.delete(oldestKey799);
    }
  }
}

const cache799 = new LRUCache799(2);
const output799 = [];

cache799.put(1, 1);
cache799.put(2, 2);

output799.push(cache799.get(1));

cache799.put(3, 3);

output799.push(cache799.get(2));

cache799.put(4, 4);

output799.push(cache799.get(1));
output799.push(cache799.get(3));
output799.push(cache799.get(4));

console.log(output799);

// Expected Output: [1, -1, -1, 3, 4]

/* =====================================================
   Challenge 800: Minimum Cost to Cut a Stick

   Description:
   একটি stick-এর length এবং কিছু cutting position দেওয়া আছে।

   প্রতিবার stick কাটার cost হবে কাটার সময় stick-এর
   বর্তমান length।

   সবগুলো cut সম্পন্ন করতে minimum total cost বের করুন।

   Dynamic Programming এবং interval DP ব্যবহার করুন।

   Example:
   Stick Length = 7
   Cuts = [1, 3, 4, 5]

   Expected Output:
   16
   ===================================================== */

function minCostToCut800(length800, cuts800) {
  const positions800 = [
    0,
    ...cuts800.slice().sort((a800, b800) => a800 - b800),
    length800,
  ];

  const size800 = positions800.length;

  const dp800 = Array.from({ length: size800 }, () => Array(size800).fill(0));

  // gap = দুই boundary-এর মাঝখানে interval size।
  for (let gap800 = 2; gap800 < size800; gap800++) {
    for (let left800 = 0; left800 + gap800 < size800; left800++) {
      const right800 = left800 + gap800;

      dp800[left800][right800] = Infinity;

      for (let cut800 = left800 + 1; cut800 < right800; cut800++) {
        const currentCost800 =
          positions800[right800] -
          positions800[left800] +
          dp800[left800][cut800] +
          dp800[cut800][right800];

        dp800[left800][right800] = Math.min(
          dp800[left800][right800],
          currentCost800,
        );
      }

      // কোনো cut না থাকলে cost শূন্য থাকবে।
      if (dp800[left800][right800] === Infinity) {
        dp800[left800][right800] = 0;
      }
    }
  }

  return dp800[0][size800 - 1];
}

console.log(minCostToCut800(7, [1, 3, 4, 5]));

// Expected Output: 16

/* =====================================================
   JavaScript Daily Challenges: 801–810
   ===================================================== */

/* =====================================================
   Challenge 801: Find the Celebrity

   Description:
   একটি party-তে n জন মানুষ আছে। একটি matrix দেওয়া
   হয়েছে যেখানে knows[a][b] = 1 মানে ব্যক্তি a,
   ব্যক্তি b-কে চেনেন।

   Celebrity এমন একজন ব্যক্তি:
   1. তিনি কাউকে চেনেন না।
   2. সবাই তাকে চেনে।

   Celebrity থাকলে তার index return করুন।
   না থাকলে -1 return করুন।

   Example:
   knows = [
     [0, 1, 1],
     [0, 0, 1],
     [0, 0, 0]
   ]

   Expected Output:
   2
   ===================================================== */

function findCelebrity801(knows801) {
  const n801 = knows801.length;

  if (n801 === 0) return -1;

  let candidate801 = 0;

  // প্রথমে সম্ভাব্য celebrity বের করুন।
  for (let i801 = 1; i801 < n801; i801++) {
    if (knows801[candidate801][i801] === 1) {
      candidate801 = i801;
    }
  }

  // Candidate সত্যিকারের celebrity কি না যাচাই করুন।
  for (let i801 = 0; i801 < n801; i801++) {
    if (i801 === candidate801) continue;

    if (
      knows801[candidate801][i801] === 1 ||
      knows801[i801][candidate801] === 0
    ) {
      return -1;
    }
  }

  return candidate801;
}

console.log(
  findCelebrity801([
    [0, 1, 1],
    [0, 0, 1],
    [0, 0, 0],
  ]),
);

// Expected Output: 2

/* =====================================================
   Challenge 802: Word Search in a Grid

   Description:
   একটি 2D character board এবং একটি word দেওয়া আছে।

   Board-এর পাশাপাশি থাকা character ব্যবহার করে word
   তৈরি করা সম্ভব কি না খুঁজে বের করুন।

   পাশাপাশি বলতে up, down, left, right বোঝানো হয়েছে।

   একই cell একটি word তৈরিতে একাধিকবার ব্যবহার করা যাবে না।

   Example:
   board = [
     ["A", "B", "C", "E"],
     ["S", "F", "C", "S"],
     ["A", "D", "E", "E"]
   ]

   word = "ABCCED"

   Expected Output:
   true
   ===================================================== */

function wordSearch802(board802, word802) {
  const rows802 = board802.length;

  if (rows802 === 0) return false;

  const cols802 = board802[0].length;

  if (word802.length > rows802 * cols802) {
    return false;
  }

  function dfs802(row802, col802, index802) {
    if (index802 === word802.length) {
      return true;
    }

    if (
      row802 < 0 ||
      col802 < 0 ||
      row802 >= rows802 ||
      col802 >= cols802 ||
      board802[row802][col802] !== word802[index802]
    ) {
      return false;
    }

    // একই cell পুনরায় ব্যবহার বন্ধ করুন।
    const original802 = board802[row802][col802];
    board802[row802][col802] = null;

    const found802 =
      dfs802(row802 - 1, col802, index802 + 1) ||
      dfs802(row802 + 1, col802, index802 + 1) ||
      dfs802(row802, col802 - 1, index802 + 1) ||
      dfs802(row802, col802 + 1, index802 + 1);

    // Original character ফিরিয়ে দিন।
    board802[row802][col802] = original802;

    return found802;
  }

  for (let row802 = 0; row802 < rows802; row802++) {
    for (let col802 = 0; col802 < cols802; col802++) {
      if (dfs802(row802, col802, 0)) {
        return true;
      }
    }
  }

  return false;
}

console.log(
  wordSearch802(
    [
      ["A", "B", "C", "E"],
      ["S", "F", "C", "S"],
      ["A", "D", "E", "E"],
    ],
    "ABCCED",
  ),
);

// Expected Output: true

/* =====================================================
   Challenge 803: Solve the N-Queens Problem

   Description:
   একটি N x N chessboard-এ Nটি queen বসাতে হবে।

   এমনভাবে queen বসাতে হবে যেন:
   1. একই row-তে একাধিক queen না থাকে।
   2. একই column-এ একাধিক queen না থাকে।
   3. একই diagonal-এ একাধিক queen না থাকে।

   সব possible valid arrangement return করুন।

   Example:
   n = 4

   Expected Output:
   [
     [".Q..", "...Q", "Q...", "..Q."],
     ["..Q.", "Q...", "...Q", ".Q.."]
   ]
   ===================================================== */

function solveNQueens803(n803) {
  const results803 = [];
  const board803 = Array.from({ length: n803 }, () => Array(n803).fill("."));

  const columns803 = new Set();
  const diagonals1803 = new Set();
  const diagonals2803 = new Set();

  function backtrack803(row803) {
    if (row803 === n803) {
      results803.push(board803.map((row803) => row803.join("")));

      return;
    }

    for (let col803 = 0; col803 < n803; col803++) {
      const diagonal1803 = row803 - col803;
      const diagonal2803 = row803 + col803;

      if (
        columns803.has(col803) ||
        diagonals1803.has(diagonal1803) ||
        diagonals2803.has(diagonal2803)
      ) {
        continue;
      }

      board803[row803][col803] = "Q";

      columns803.add(col803);
      diagonals1803.add(diagonal1803);
      diagonals2803.add(diagonal2803);

      backtrack803(row803 + 1);

      // Backtracking: আগের অবস্থায় ফিরে যাওয়া।
      board803[row803][col803] = ".";

      columns803.delete(col803);
      diagonals1803.delete(diagonal1803);
      diagonals2803.delete(diagonal2803);
    }
  }

  backtrack803(0);

  return results803;
}

console.log(solveNQueens803(4));

// Expected Output:
// [
//   [".Q..", "...Q", "Q...", "..Q."],
//   ["..Q.", "Q...", "...Q", ".Q.."]
// ]

/* =====================================================
   Challenge 804: Find Median from Data Stream

   Description:
   একটি data stream-এ একের পর এক number আসবে।

   প্রতিবার নতুন number যোগ করার পর median বের করতে হবে।

   Median:
   - Odd সংখ্যক element হলে middle value।
   - Even সংখ্যক element হলে middle দুইটির average।

   দুটি heap ব্যবহার করে efficient solution তৈরি করুন।

   Example:
   addNum(5)
   addNum(10)
   findMedian() → 7.5
   addNum(15)
   findMedian() → 10

   Expected Output:
   7.5
   10
   ===================================================== */

// Max Heap এবং Min Heap-এর জন্য reusable class।

class BinaryHeap804 {
  constructor(compare804) {
    this.values804 = [];
    this.compare804 = compare804;
  }

  size() {
    return this.values804.length;
  }

  peek() {
    return this.values804[0];
  }

  push(value804) {
    this.values804.push(value804);

    let index804 = this.values804.length - 1;

    while (index804 > 0) {
      const parent804 = Math.floor((index804 - 1) / 2);

      if (
        !this.compare804(this.values804[index804], this.values804[parent804])
      ) {
        break;
      }

      [this.values804[index804], this.values804[parent804]] = [
        this.values804[parent804],
        this.values804[index804],
      ];

      index804 = parent804;
    }
  }

  pop() {
    if (this.values804.length === 0) {
      return undefined;
    }

    const root804 = this.values804[0];
    const last804 = this.values804.pop();

    if (this.values804.length > 0) {
      this.values804[0] = last804;

      let index804 = 0;

      while (true) {
        const left804 = index804 * 2 + 1;
        const right804 = index804 * 2 + 2;

        let best804 = index804;

        if (
          left804 < this.values804.length &&
          this.compare804(this.values804[left804], this.values804[best804])
        ) {
          best804 = left804;
        }

        if (
          right804 < this.values804.length &&
          this.compare804(this.values804[right804], this.values804[best804])
        ) {
          best804 = right804;
        }

        if (best804 === index804) {
          break;
        }

        [this.values804[index804], this.values804[best804]] = [
          this.values804[best804],
          this.values804[index804],
        ];

        index804 = best804;
      }
    }

    return root804;
  }
}

class MedianFinder804 {
  constructor() {
    // Lower half: Max Heap
    this.lower804 = new BinaryHeap804((a804, b804) => a804 > b804);

    // Upper half: Min Heap
    this.upper804 = new BinaryHeap804((a804, b804) => a804 < b804);
  }

  addNum(num804) {
    if (this.lower804.size() === 0 || num804 <= this.lower804.peek()) {
      this.lower804.push(num804);
    } else {
      this.upper804.push(num804);
    }

    // দুই heap-এর size balance করুন।
    if (this.lower804.size() > this.upper804.size() + 1) {
      this.upper804.push(this.lower804.pop());
    }

    if (this.upper804.size() > this.lower804.size()) {
      this.lower804.push(this.upper804.pop());
    }
  }

  findMedian() {
    if (this.lower804.size() === this.upper804.size()) {
      return (this.lower804.peek() + this.upper804.peek()) / 2;
    }

    return this.lower804.peek();
  }
}

const medianFinder804 = new MedianFinder804();

medianFinder804.addNum(5);
medianFinder804.addNum(10);

console.log(medianFinder804.findMedian());
// Expected Output: 7.5

medianFinder804.addNum(15);

console.log(medianFinder804.findMedian());
// Expected Output: 10

/* =====================================================
   Challenge 805: Maximum Width Ramp

   Description:
   একটি array দেওয়া আছে।

   এমন দুটি index i এবং j খুঁজুন যেখানে:
   i < j এবং nums[i] <= nums[j]

   তাদের difference j - i যত বড় সম্ভব,
   সেই maximum width return করুন।

   Example:
   nums = [6, 0, 8, 2, 1, 5]

   Best pair:
   i = 1, j = 5

   Expected Output:
   4
   ===================================================== */

function maxWidthRamp805(nums805) {
  const stack805 = [];

  // Decreasing values-এর index stack তৈরি করুন।
  for (let i805 = 0; i805 < nums805.length; i805++) {
    if (
      stack805.length === 0 ||
      nums805[i805] < nums805[stack805[stack805.length - 1]]
    ) {
      stack805.push(i805);
    }
  }

  let maxWidth805 = 0;

  // ডান দিক থেকে index পরীক্ষা করুন।
  for (let j805 = nums805.length - 1; j805 >= 0; j805--) {
    while (
      stack805.length > 0 &&
      nums805[j805] >= nums805[stack805[stack805.length - 1]]
    ) {
      const i805 = stack805.pop();

      maxWidth805 = Math.max(maxWidth805, j805 - i805);
    }
  }

  return maxWidth805;
}

console.log(maxWidthRamp805([6, 0, 8, 2, 1, 5]));

// Expected Output: 4

/* =====================================================
   Challenge 806: Longest Mountain in an Array

   Description:
   একটি array-তে mountain হলো এমন একটি contiguous
   subarray যেখানে:

   1. প্রথমে values strictly increasing।
   2. এরপর values strictly decreasing।
   3. Peak-এর আগে এবং পরে অন্তত একটি element থাকবে।

   সবচেয়ে বড় mountain-এর length বের করুন।

   Example:
   nums = [2, 1, 4, 7, 3, 2, 5]

   Mountain = [1, 4, 7, 3, 2]

   Expected Output:
   5
   ===================================================== */

function longestMountain806(nums806) {
  const n806 = nums806.length;

  let maxLength806 = 0;
  let up806 = 0;
  let down806 = 0;

  for (let i806 = 1; i806 < n806; i806++) {
    if (down806 > 0 && nums806[i806 - 1] < nums806[i806]) {
      // নতুন mountain শুরু।
      up806 = 0;
      down806 = 0;
    }

    if (nums806[i806 - 1] < nums806[i806]) {
      up806++;
    } else if (nums806[i806 - 1] > nums806[i806]) {
      down806++;
    } else {
      // Equal values mountain ভেঙে দেয়।
      up806 = 0;
      down806 = 0;
    }

    if (up806 > 0 && down806 > 0) {
      maxLength806 = Math.max(maxLength806, up806 + down806 + 1);
    }
  }

  return maxLength806;
}

console.log(longestMountain806([2, 1, 4, 7, 3, 2, 5]));

// Expected Output: 5

/* =====================================================
   Challenge 807: Find the Duplicate Number

   Description:
   একটি array-তে n + 1টি integer আছে।
   প্রতিটি number-এর range 1 থেকে n।

   একটি number একাধিকবার এসেছে।
   Duplicate number খুঁজে বের করুন।

   শর্ত:
   - Array modify করা যাবে না।
   - Extra array বা Set ব্যবহার করা যাবে না।

   Floyd's Cycle Detection Algorithm ব্যবহার করুন।

   Example:
   nums = [1, 3, 4, 2, 2]

   Expected Output:
   2
   ===================================================== */

function findDuplicate807(nums807) {
  let slow807 = nums807[0];
  let fast807 = nums807[0];

  // প্রথমে cycle-এর ভিতরে meeting point খুঁজুন।
  do {
    slow807 = nums807[slow807];
    fast807 = nums807[nums807[fast807]];
  } while (slow807 !== fast807);

  // Cycle-এর entrance খুঁজুন।
  slow807 = nums807[0];

  while (slow807 !== fast807) {
    slow807 = nums807[slow807];
    fast807 = nums807[fast807];
  }

  return slow807;
}

console.log(findDuplicate807([1, 3, 4, 2, 2]));

// Expected Output: 2

/* =====================================================
   Challenge 808: Minimum Swaps to Group All 1s Together

   Description:
   একটি binary array দেওয়া আছে যেখানে শুধু 0 এবং 1 আছে।

   সবগুলো 1-কে পাশাপাশি আনতে minimum কতগুলো swap
   প্রয়োজন তা বের করুন।

   যেকোনো দুটি position-এর element swap করা যাবে।

   Sliding Window ব্যবহার করুন।

   Example:
   nums = [1, 0, 1, 0, 1]

   Total ones = 3

   Expected Output:
   1
   ===================================================== */

function minSwapsToGroupOnes808(nums808) {
  const totalOnes808 = nums808.reduce(
    (sum808, value808) => sum808 + value808,
    0,
  );

  if (totalOnes808 <= 1) {
    return 0;
  }

  let zeros808 = 0;

  // প্রথম window-এর zeros গণনা।
  for (let i808 = 0; i808 < totalOnes808; i808++) {
    if (nums808[i808] === 0) {
      zeros808++;
    }
  }

  let minSwaps808 = zeros808;

  // পরবর্তী window-গুলো পরীক্ষা করুন।
  for (let right808 = totalOnes808; right808 < nums808.length; right808++) {
    const left808 = right808 - totalOnes808;

    if (nums808[left808] === 0) {
      zeros808--;
    }

    if (nums808[right808] === 0) {
      zeros808++;
    }

    minSwaps808 = Math.min(minSwaps808, zeros808);
  }

  return minSwaps808;
}

console.log(minSwapsToGroupOnes808([1, 0, 1, 0, 1]));

// Expected Output: 1

/* =====================================================
   Challenge 809: Count Smaller Numbers After Self

   Description:
   একটি integer array দেওয়া আছে।

   প্রতিটি element-এর জন্য তার ডান পাশে কতগুলো
   element তার চেয়ে ছোট, তা গণনা করুন।

   Merge Sort ব্যবহার করে efficient solution তৈরি করুন।

   Example:
   nums = [5, 2, 6, 1]

   Expected Output:
   [2, 1, 1, 0]

   Explanation:
   5-এর পরে 2 এবং 1 ছোট।
   2-এর পরে শুধু 1 ছোট।
   6-এর পরে শুধু 1 ছোট।
   1-এর পরে কিছু নেই।
   ===================================================== */

function countSmaller809(nums809) {
  const n809 = nums809.length;

  const counts809 = Array(n809).fill(0);

  const indices809 = Array.from({ length: n809 }, (_, index809) => index809);

  const temp809 = Array(n809);

  function mergeSort809(left809, right809) {
    if (left809 >= right809) {
      return;
    }

    const middle809 = Math.floor((left809 + right809) / 2);

    mergeSort809(left809, middle809);
    mergeSort809(middle809 + 1, right809);

    let i809 = left809;
    let j809 = middle809 + 1;
    let k809 = left809;

    let smaller809 = 0;

    while (i809 <= middle809 && j809 <= right809) {
      if (nums809[indices809[j809]] < nums809[indices809[i809]]) {
        temp809[k809++] = indices809[j809++];
        smaller809++;
      } else {
        counts809[indices809[i809]] += smaller809;

        temp809[k809++] = indices809[i809++];
      }
    }

    while (i809 <= middle809) {
      counts809[indices809[i809]] += smaller809;

      temp809[k809++] = indices809[i809++];
    }

    while (j809 <= right809) {
      temp809[k809++] = indices809[j809++];
    }

    for (let index809 = left809; index809 <= right809; index809++) {
      indices809[index809] = temp809[index809];
    }
  }

  mergeSort809(0, n809 - 1);

  return counts809;
}

console.log(countSmaller809([5, 2, 6, 1]));

// Expected Output: [2, 1, 1, 0]

/* =====================================================
   Challenge 810: Burst Balloons

   Description:
   কিছু balloon দেওয়া আছে। প্রতিটি balloon-এর একটি value আছে।

   কোনো balloon burst করলে পাওয়া যাবে:

   Left balloon value × Current balloon value ×
   Right balloon value

   Balloon burst হওয়ার পর তার পাশের balloon দুটি
   নতুন neighbor হয়ে যাবে।

   সব balloon burst করে maximum coins সংগ্রহ করুন।

   Boundary-তে balloon না থাকলে তার value 1 ধরুন।

   Interval Dynamic Programming ব্যবহার করুন।

   Example:
   nums = [3, 1, 5, 8]

   Expected Output:
   167
   ===================================================== */

function maxCoins810(nums810) {
  const balloons810 = [1, ...nums810, 1];

  const n810 = balloons810.length;

  const dp810 = Array.from({ length: n810 }, () => Array(n810).fill(0));

  // left এবং right-এর মাঝখানে balloon burst করব।
  for (let gap810 = 2; gap810 < n810; gap810++) {
    for (let left810 = 0; left810 + gap810 < n810; left810++) {
      const right810 = left810 + gap810;

      for (let last810 = left810 + 1; last810 < right810; last810++) {
        const coins810 =
          balloons810[left810] * balloons810[last810] * balloons810[right810];

        const total810 =
          dp810[left810][last810] + coins810 + dp810[last810][right810];

        dp810[left810][right810] = Math.max(dp810[left810][right810], total810);
      }
    }
  }

  return dp810[0][n810 - 1];
}

console.log(maxCoins810([3, 1, 5, 8]));

// Expected Output: 167

/* =====================================================
   END OF CHALLENGES 801–810
   ===================================================== */

/* =====================================================
   JavaScript Daily Challenges: 811–820
   ===================================================== */

/* =====================================================
   Challenge 811: Find the Shortest Bridge

   Description:
   একটি binary grid দেওয়া আছে যেখানে:
   1 = Land
   0 = Water

   Grid-এ দুটি আলাদা island আছে।
   একটি island-এর land-কে অন্য island-এর land-এর
   সাথে connect করতে minimum কতগুলো water cell
   পরিবর্তন করতে হবে তা বের করুন।

   BFS ব্যবহার করুন।

   Example:
   grid = [
     [0, 1],
     [1, 0]
   ]

   Expected Output:
   1
   ===================================================== */

function shortestBridge811(grid811) {
  const rows811 = grid811.length;
  const cols811 = grid811[0].length;

  const queue811 = [];
  const directions811 = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  let found811 = false;

  // প্রথম island-এর সব land খুঁজে বের করুন।
  function markIsland811(row811, col811) {
    if (
      row811 < 0 ||
      col811 < 0 ||
      row811 >= rows811 ||
      col811 >= cols811 ||
      grid811[row811][col811] !== 1
    ) {
      return;
    }

    grid811[row811][col811] = 2;
    queue811.push([row811, col811]);

    for (const [dr811, dc811] of directions811) {
      markIsland811(row811 + dr811, col811 + dc811);
    }
  }

  for (let row811 = 0; row811 < rows811; row811++) {
    for (let col811 = 0; col811 < cols811; col811++) {
      if (grid811[row811][col811] === 1) {
        markIsland811(row811, col811);
        found811 = true;
        break;
      }
    }

    if (found811) break;
  }

  // প্রথম island থেকে BFS শুরু করুন।
  let front811 = 0;
  let distance811 = 0;

  while (front811 < queue811.length) {
    const levelSize811 = queue811.length - front811;

    for (let i811 = 0; i811 < levelSize811; i811++) {
      const [row811, col811] = queue811[front811++];

      for (const [dr811, dc811] of directions811) {
        const nextRow811 = row811 + dr811;
        const nextCol811 = col811 + dc811;

        if (
          nextRow811 < 0 ||
          nextCol811 < 0 ||
          nextRow811 >= rows811 ||
          nextCol811 >= cols811
        ) {
          continue;
        }

        if (grid811[nextRow811][nextCol811] === 1) {
          return distance811;
        }

        if (grid811[nextRow811][nextCol811] === 0) {
          grid811[nextRow811][nextCol811] = 2;

          queue811.push([nextRow811, nextCol811]);
        }
      }
    }

    distance811++;
  }

  return -1;
}

console.log(
  shortestBridge811([
    [0, 1],
    [1, 0],
  ]),
);

// Expected Output: 1

/* =====================================================
   Challenge 812: Partition Equal Subset Sum

   Description:
   একটি positive integer array দেওয়া আছে।

   Array-টিকে দুটি subset-এ ভাগ করা সম্ভব কি না
   পরীক্ষা করুন যেন দুটি subset-এর sum সমান হয়।

   Dynamic Programming ব্যবহার করুন।

   Example:
   nums = [1, 5, 11, 5]

   Possible subsets:
   [1, 5, 5] = 11
   [11] = 11

   Expected Output:
   true
   ===================================================== */

function canPartition812(nums812) {
  const total812 = nums812.reduce((sum812, value812) => sum812 + value812, 0);

  if (total812 % 2 !== 0) {
    return false;
  }

  const target812 = total812 / 2;

  const dp812 = Array(target812 + 1).fill(false);

  dp812[0] = true;

  for (const num812 of nums812) {
    for (let sum812 = target812; sum812 >= num812; sum812--) {
      dp812[sum812] = dp812[sum812] || dp812[sum812 - num812];
    }
  }

  return dp812[target812];
}

console.log(canPartition812([1, 5, 11, 5]));

// Expected Output: true

/* =====================================================
   Challenge 813: Gas Station Circular Tour

   Description:
   একটি circular route-এ কয়েকটি gas station আছে।

   gas[i] = station i থেকে পাওয়া fuel
   cost[i] = station i থেকে পরের station-এ যেতে fuel cost

   গাড়ির fuel tank-এর capacity সীমাহীন।

   এমন starting station-এর index বের করুন যেখান থেকে
   পুরো route ঘুরে আবার শুরুতে ফেরা সম্ভব।

   সম্ভব না হলে -1 return করুন।

   Example:
   gas  = [1, 2, 3, 4, 5]
   cost = [3, 4, 5, 1, 2]

   Expected Output:
   3
   ===================================================== */

function canCompleteCircuit813(gas813, cost813) {
  let totalGas813 = 0;
  let totalCost813 = 0;

  let currentFuel813 = 0;
  let start813 = 0;

  for (let i813 = 0; i813 < gas813.length; i813++) {
    totalGas813 += gas813[i813];
    totalCost813 += cost813[i813];

    currentFuel813 += gas813[i813] - cost813[i813];

    if (currentFuel813 < 0) {
      start813 = i813 + 1;
      currentFuel813 = 0;
    }
  }

  if (totalGas813 < totalCost813) {
    return -1;
  }

  return start813;
}

console.log(canCompleteCircuit813([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]));

// Expected Output: 3

/* =====================================================
   Challenge 814: Maximum Sum Circular Subarray

   Description:
   একটি circular integer array দেওয়া আছে।

   এমন একটি non-empty subarray খুঁজুন যার sum সর্বোচ্চ।

   Circular হওয়ার কারণে শেষ element-এর পর আবার
   প্রথম element আসতে পারে।

   Example:
   nums = [5, -3, 5]

   Circular maximum subarray:
   [5, 5] = 10

   Expected Output:
   10
   ===================================================== */

function maxCircularSubarray814(nums814) {
  let total814 = 0;

  let maxCurrent814 = nums814[0];
  let maxSum814 = nums814[0];

  let minCurrent814 = nums814[0];
  let minSum814 = nums814[0];

  total814 = nums814[0];

  for (let i814 = 1; i814 < nums814.length; i814++) {
    const num814 = nums814[i814];

    total814 += num814;

    maxCurrent814 = Math.max(num814, maxCurrent814 + num814);

    maxSum814 = Math.max(maxSum814, maxCurrent814);

    minCurrent814 = Math.min(num814, minCurrent814 + num814);

    minSum814 = Math.min(minSum814, minCurrent814);
  }

  // সব element negative হলে circular result ব্যবহার করা যাবে না।
  if (maxSum814 < 0) {
    return maxSum814;
  }

  return Math.max(maxSum814, total814 - minSum814);
}

console.log(maxCircularSubarray814([5, -3, 5]));

// Expected Output: 10

/* =====================================================
   Challenge 815: Minimum Number of Arrows to Burst Balloons

   Description:
   প্রতিটি balloon একটি horizontal interval দিয়ে
   represent করা হয়েছে।

   একটি arrow ছুড়লে নির্দিষ্ট position-এর মধ্য দিয়ে
   যেসব balloon যায়, সব burst হবে।

   সব balloon burst করতে minimum কতগুলো arrow লাগবে?

   Greedy Algorithm ব্যবহার করুন।

   Example:
   points = [
     [10, 16],
     [2, 8],
     [1, 6],
     [7, 12]
   ]

   Expected Output:
   2
   ===================================================== */

function findMinArrows815(points815) {
  if (points815.length === 0) {
    return 0;
  }

  const sorted815 = points815
    .map((point815) => [...point815])
    .sort((a815, b815) => a815[1] - b815[1]);

  let arrows815 = 1;
  let arrowPosition815 = sorted815[0][1];

  for (let i815 = 1; i815 < sorted815.length; i815++) {
    const [start815, end815] = sorted815[i815];

    if (start815 > arrowPosition815) {
      arrows815++;
      arrowPosition815 = end815;
    }
  }

  return arrows815;
}

console.log(
  findMinArrows815([
    [10, 16],
    [2, 8],
    [1, 6],
    [7, 12],
  ]),
);

// Expected Output: 2

/* =====================================================
   Challenge 816: Find the Single Number Among Triples

   Description:
   একটি integer array দেওয়া আছে যেখানে প্রতিটি number
   তিনবার এসেছে, শুধু একটি number একবার এসেছে।

   সেই single number খুঁজে বের করুন।

   Extra array বা object ব্যবহার করা যাবে না।

   Bit Manipulation ব্যবহার করুন।

   Example:
   nums = [2, 2, 3, 2]

   Expected Output:
   3
   ===================================================== */

function singleNumber816(nums816) {
  let ones816 = 0;
  let twos816 = 0;

  for (const num816 of nums816) {
    ones816 = (ones816 ^ num816) & ~twos816;

    twos816 = (twos816 ^ num816) & ~ones816;
  }

  return ones816;
}

console.log(singleNumber816([2, 2, 3, 2]));

// Expected Output: 3

/* =====================================================
   Challenge 817: Find All Anagrams in a String

   Description:
   দুটি string দেওয়া আছে:

   s = main string
   p = pattern string

   s-এর মধ্যে p-এর সব anagram কোথায় শুরু হয়েছে,
   সেই index-গুলো return করুন।

   Anagram হলো একই character-এর ভিন্ন arrangement।

   Sliding Window ব্যবহার করুন।

   Example:
   s = "cbaebabacd"
   p = "abc"

   Expected Output:
   [0, 6]
   ===================================================== */

function findAnagrams817(s817, p817) {
  if (p817.length > s817.length) {
    return [];
  }

  const result817 = [];

  const need817 = Array(26).fill(0);
  const window817 = Array(26).fill(0);

  for (const char817 of p817) {
    need817[char817.charCodeAt(0) - 97]++;
  }

  for (let i817 = 0; i817 < s817.length; i817++) {
    const current817 = s817.charCodeAt(i817) - 97;

    window817[current817]++;

    // Window-এর size pattern-এর size-এর বেশি হলে
    // বাম পাশের character সরিয়ে দিন।
    if (i817 >= p817.length) {
      const left817 = s817.charCodeAt(i817 - p817.length) - 97;

      window817[left817]--;
    }

    if (
      i817 >= p817.length - 1 &&
      window817.every((count817, index817) => count817 === need817[index817])
    ) {
      result817.push(i817 - p817.length + 1);
    }
  }

  return result817;
}

console.log(findAnagrams817("cbaebabacd", "abc"));

// Expected Output: [0, 6]

/* =====================================================
   Challenge 818: Longest Repeating Character Replacement

   Description:
   একটি uppercase string এবং একটি integer k দেওয়া আছে।

   সর্বোচ্চ kটি character পরিবর্তন করে একই character
   দিয়ে তৈরি করা যায় এমন সবচেয়ে বড় substring-এর
   length বের করুন।

   Sliding Window ব্যবহার করুন।

   Example:
   s = "AABABBA"
   k = 1

   Possible substring:
   "AABAB" → একটি B পরিবর্তন করে "AAAAA"

   Expected Output:
   4
   ===================================================== */

function characterReplacement818(s818, k818) {
  const frequency818 = Array(26).fill(0);

  let left818 = 0;
  let maxFrequency818 = 0;
  let maxLength818 = 0;

  for (let right818 = 0; right818 < s818.length; right818++) {
    const index818 = s818.charCodeAt(right818) - 65;

    frequency818[index818]++;

    maxFrequency818 = Math.max(maxFrequency818, frequency818[index818]);

    const windowSize818 = right818 - left818 + 1;

    // পরিবর্তনের সংখ্যা k-এর বেশি হলে window ছোট করুন।
    if (windowSize818 - maxFrequency818 > k818) {
      const leftIndex818 = s818.charCodeAt(left818) - 65;

      frequency818[leftIndex818]--;
      left818++;
    }

    maxLength818 = Math.max(maxLength818, right818 - left818 + 1);
  }

  return maxLength818;
}

console.log(characterReplacement818("AABABBA", 1));

// Expected Output: 4

/* =====================================================
   Challenge 819: Maximum Length of Pair Chain

   Description:
   প্রতিটি pair [a, b] একটি interval নির্দেশ করে।

   একটি pair-এর পর আরেকটি pair যুক্ত করা যাবে যদি
   আগের pair-এর শেষ value পরের pair-এর প্রথম value-এর
   চেয়ে ছোট হয়।

   সবচেয়ে বড় chain-এর length বের করুন।

   Greedy Algorithm ব্যবহার করুন।

   Example:
   pairs = [
     [1, 2],
     [2, 3],
     [3, 4]
   ]

   Expected Output:
   2

   Explanation:
   [1, 2] এবং [3, 4] যুক্ত করা যাবে।
   ===================================================== */

function findLongestChain819(pairs819) {
  const sorted819 = pairs819
    .map((pair819) => [...pair819])
    .sort((a819, b819) => a819[1] - b819[1]);

  let chainLength819 = 0;
  let lastEnd819 = -Infinity;

  for (const [start819, end819] of sorted819) {
    if (start819 > lastEnd819) {
      chainLength819++;
      lastEnd819 = end819;
    }
  }

  return chainLength819;
}

console.log(
  findLongestChain819([
    [1, 2],
    [2, 3],
    [3, 4],
  ]),
);

// Expected Output: 2

/* =====================================================
   Challenge 820: Minimum Cost For Tickets

   Description:
   একটি বছরে আপনি কোন কোন দিনে travel করবেন তার list
   দেওয়া আছে।

   তিন ধরনের travel pass পাওয়া যায়:

   1-day pass
   7-day pass
   30-day pass

   প্রতিটি pass-এর আলাদা cost আছে।

   সব travel day cover করতে minimum total cost বের করুন।

   Dynamic Programming ব্যবহার করুন।

   Example:
   days = [1, 4, 6, 7, 8, 20]
   costs = [2, 7, 15]

   Expected Output:
   11

   Explanation:
   1-day pass: Day 1 = 2
   7-day pass: Day 4 থেকে Day 10 = 7
   1-day pass: Day 20 = 2

   Total = 11
   ===================================================== */

function mincostTickets820(days820, costs820) {
  const lastDay820 = days820[days820.length - 1];

  const travel820 = new Set(days820);

  const dp820 = Array(lastDay820 + 1).fill(0);

  for (let day820 = 1; day820 <= lastDay820; day820++) {
    if (!travel820.has(day820)) {
      dp820[day820] = dp820[day820 - 1];
      continue;
    }

    const oneDay820 = dp820[Math.max(0, day820 - 1)] + costs820[0];

    const sevenDays820 = dp820[Math.max(0, day820 - 7)] + costs820[1];

    const thirtyDays820 = dp820[Math.max(0, day820 - 30)] + costs820[2];

    dp820[day820] = Math.min(oneDay820, sevenDays820, thirtyDays820);
  }

  return dp820[lastDay820];
}

console.log(mincostTickets820([1, 4, 6, 7, 8, 20], [2, 7, 15]));

// Expected Output: 11

/* =====================================================
   END OF CHALLENGES 811–820
   ===================================================== */

/* =====================================================
   JavaScript Daily Challenges: 821–830
   ===================================================== */

/* =====================================================
   Challenge 821: Find the Minimum in Rotated Sorted Array

   Description:
   একটি ascending sorted array-কে কয়েকবার rotate করা হয়েছে।

   Array-এর minimum element খুঁজে বের করুন।

   Binary Search ব্যবহার করুন।

   Example:
   nums = [4, 5, 6, 7, 0, 1, 2]

   Expected Output:
   0
   ===================================================== */

function findMin821(nums821) {
  if (nums821.length === 0) return null;

  let left821 = 0;
  let right821 = nums821.length - 1;

  while (left821 < right821) {
    const mid821 = Math.floor((left821 + right821) / 2);

    if (nums821[mid821] > nums821[right821]) {
      left821 = mid821 + 1;
    } else {
      right821 = mid821;
    }
  }

  return nums821[left821];
}

console.log(findMin821([4, 5, 6, 7, 0, 1, 2]));

// Expected Output: 0

/* =====================================================
   Challenge 822: Find Peak Element

   Description:
   একটি array দেওয়া আছে।

   এমন একটি element-এর index খুঁজুন যেটি তার
   পাশের element-গুলোর চেয়ে বড়।

   Array-এর বাইরের element-কে negative infinity
   হিসেবে বিবেচনা করুন।

   Binary Search ব্যবহার করুন।

   Example:
   nums = [1, 2, 3, 1]

   Expected Output:
   2

   Explanation:
   nums[2] = 3, যা তার পাশের element দুটির চেয়ে বড়।
   ===================================================== */

function findPeakElement822(nums822) {
  if (nums822.length === 0) return -1;

  let left822 = 0;
  let right822 = nums822.length - 1;

  while (left822 < right822) {
    const mid822 = Math.floor((left822 + right822) / 2);

    if (nums822[mid822] < nums822[mid822 + 1]) {
      left822 = mid822 + 1;
    } else {
      right822 = mid822;
    }
  }

  return left822;
}

console.log(findPeakElement822([1, 2, 3, 1]));

// Expected Output: 2

/* =====================================================
   Challenge 823: Find the First and Last Position
   of an Element in a Sorted Array

   Description:
   একটি sorted array এবং target দেওয়া আছে।

   Target-এর প্রথম এবং শেষ occurrence-এর index বের করুন।

   Target না থাকলে [-1, -1] return করুন।

   Binary Search ব্যবহার করুন।

   Example:
   nums = [5, 7, 7, 8, 8, 10]
   target = 8

   Expected Output:
   [3, 4]
   ===================================================== */

function searchRange823(nums823, target823) {
  function findPosition823(findFirst823) {
    let left823 = 0;
    let right823 = nums823.length - 1;
    let answer823 = -1;

    while (left823 <= right823) {
      const mid823 = Math.floor((left823 + right823) / 2);

      if (nums823[mid823] === target823) {
        answer823 = mid823;

        if (findFirst823) {
          right823 = mid823 - 1;
        } else {
          left823 = mid823 + 1;
        }
      } else if (nums823[mid823] < target823) {
        left823 = mid823 + 1;
      } else {
        right823 = mid823 - 1;
      }
    }

    return answer823;
  }

  return [findPosition823(true), findPosition823(false)];
}

console.log(searchRange823([5, 7, 7, 8, 8, 10], 8));

// Expected Output: [3, 4]

/* =====================================================
   Challenge 824: Implement a Queue Using Two Stacks

   Description:
   দুটি Stack ব্যবহার করে একটি Queue তৈরি করুন।

   Queue-তে নিচের operation থাকবে:

   enqueue(value): শেষে element যোগ করবে।
   dequeue(): প্রথম element remove করে return করবে।
   peek(): প্রথম element দেখাবে।
   isEmpty(): Queue খালি কি না জানাবে।

   Example:
   enqueue(10)
   enqueue(20)
   enqueue(30)
   dequeue()  → 10
   peek()     → 20
   isEmpty()  → false

   Expected Output:
   10
   20
   false
   ===================================================== */

class QueueUsingStacks824 {
  constructor() {
    this.inputStack824 = [];
    this.outputStack824 = [];
  }

  enqueue(value824) {
    this.inputStack824.push(value824);
  }

  moveElements824() {
    if (this.outputStack824.length === 0) {
      while (this.inputStack824.length > 0) {
        this.outputStack824.push(this.inputStack824.pop());
      }
    }
  }

  dequeue() {
    this.moveElements824();

    if (this.outputStack824.length === 0) {
      return null;
    }

    return this.outputStack824.pop();
  }

  peek() {
    this.moveElements824();

    if (this.outputStack824.length === 0) {
      return null;
    }

    return this.outputStack824[this.outputStack824.length - 1];
  }

  isEmpty() {
    return this.inputStack824.length === 0 && this.outputStack824.length === 0;
  }
}

const queue824 = new QueueUsingStacks824();

queue824.enqueue(10);
queue824.enqueue(20);
queue824.enqueue(30);

console.log(queue824.dequeue()); // 10
console.log(queue824.peek()); // 20
console.log(queue824.isEmpty()); // false

/* =====================================================
   Challenge 825: Find the K Closest Elements

   Description:
   একটি sorted array, integer k এবং target x দেওয়া আছে।

   Target-এর সবচেয়ে কাছের kটি element return করুন।

   যদি দুইটি element-এর distance সমান হয়,
   ছোট element-টিকে অগ্রাধিকার দিন।

   Result ascending order-এ থাকতে হবে।

   Example:
   arr = [1, 2, 3, 4, 5]
   k = 4
   x = 3

   Expected Output:
   [1, 2, 3, 4]
   ===================================================== */

function findClosestElements825(arr825, k825, x825) {
  let left825 = 0;
  let right825 = arr825.length - k825;

  while (left825 < right825) {
    const mid825 = Math.floor((left825 + right825) / 2);

    const leftDistance825 = x825 - arr825[mid825];

    const rightDistance825 = arr825[mid825 + k825] - x825;

    if (leftDistance825 > rightDistance825) {
      left825 = mid825 + 1;
    } else {
      right825 = mid825;
    }
  }

  return arr825.slice(left825, left825 + k825);
}

console.log(findClosestElements825([1, 2, 3, 4, 5], 4, 3));

// Expected Output: [1, 2, 3, 4]

/* =====================================================
   Challenge 826: Find the Longest Increasing Subsequence

   Description:
   একটি integer array দেওয়া আছে।

   এমন একটি subsequence খুঁজুন যেখানে প্রতিটি পরের
   element আগের element-এর চেয়ে বড়।

   Subsequence-এর element পাশাপাশি থাকা বাধ্যতামূলক নয়।

   সবচেয়ে বড় subsequence-এর length return করুন।

   Binary Search এবং patience sorting technique ব্যবহার করুন।

   Example:
   nums = [10, 9, 2, 5, 3, 7, 101, 18]

   One LIS:
   [2, 3, 7, 18]

   Expected Output:
   4
   ===================================================== */

function lengthOfLIS826(nums826) {
  const tails826 = [];

  for (const num826 of nums826) {
    let left826 = 0;
    let right826 = tails826.length;

    // প্রথম position খুঁজুন যেখানে value >= num।
    while (left826 < right826) {
      const mid826 = Math.floor((left826 + right826) / 2);

      if (tails826[mid826] < num826) {
        left826 = mid826 + 1;
      } else {
        right826 = mid826;
      }
    }

    tails826[left826] = num826;
  }

  return tails826.length;
}

console.log(lengthOfLIS826([10, 9, 2, 5, 3, 7, 101, 18]));

// Expected Output: 4

/* =====================================================
   Challenge 827: Find the Maximum Sum of Three
   Non-Overlapping Subarrays

   Description:
   একটি integer array এবং integer k দেওয়া আছে।

   তিনটি non-overlapping subarray নির্বাচন করুন।
   প্রতিটি subarray-এর length হবে k।

   তিনটি subarray-এর total sum maximum করুন।

   তাদের starting indices ascending order-এ return করুন।

   Example:
   nums = [1, 2, 1, 2, 6, 7, 5, 1]
   k = 2

   Expected Output:
   [0, 3, 5]

   Explanation:
   [1, 2] + [2, 6] + [7, 5]
   = 3 + 8 + 12
   = 23
   ===================================================== */

function maxSumOfThreeSubarrays827(nums827, k827) {
  const n827 = nums827.length;

  const windowSums827 = [];

  let currentSum827 = 0;

  for (let i827 = 0; i827 < n827; i827++) {
    currentSum827 += nums827[i827];

    if (i827 >= k827) {
      currentSum827 -= nums827[i827 - k827];
    }

    if (i827 >= k827 - 1) {
      windowSums827.push(currentSum827);
    }
  }

  const left827 = Array(windowSums827.length).fill(0);
  const right827 = Array(windowSums827.length).fill(0);

  let bestLeft827 = 0;

  for (let i827 = 0; i827 < windowSums827.length; i827++) {
    if (windowSums827[i827] > windowSums827[bestLeft827]) {
      bestLeft827 = i827;
    }

    left827[i827] = bestLeft827;
  }

  let bestRight827 = windowSums827.length - 1;

  for (let i827 = windowSums827.length - 1; i827 >= 0; i827--) {
    if (windowSums827[i827] >= windowSums827[bestRight827]) {
      bestRight827 = i827;
    }

    right827[i827] = bestRight827;
  }

  let maxTotal827 = -Infinity;
  let answer827 = [];

  for (
    let middle827 = k827;
    middle827 + k827 < windowSums827.length;
    middle827++
  ) {
    const first827 = left827[middle827 - k827];
    const third827 = right827[middle827 + k827];

    const total827 =
      windowSums827[first827] +
      windowSums827[middle827] +
      windowSums827[third827];

    if (total827 > maxTotal827) {
      maxTotal827 = total827;

      answer827 = [first827, middle827, third827];
    }
  }

  return answer827;
}

console.log(maxSumOfThreeSubarrays827([1, 2, 1, 2, 6, 7, 5, 1], 2));

// Expected Output: [0, 3, 5]

/* =====================================================
   Challenge 828: Find the Minimum Number of Refills

   Description:
   একটি long road-এর পাশে কিছু gas station আছে।

   শুরুতে গাড়ির tank full থাকবে।
   প্রতিটি gas station-এ fuel নেওয়া যাবে।

   Destination-এ পৌঁছাতে minimum কতবার refill
   করতে হবে তা বের করুন।

   প্রতিটি station-এর তথ্য:
   [position, fuel]

   Greedy Algorithm এবং Max Heap ব্যবহার করুন।

   Example:
   target = 100
   startFuel = 10

   stations = [
     [10, 60],
     [20, 30],
     [30, 30],
     [60, 40]
   ]

   Expected Output:
   2
   ===================================================== */

function minRefuelStops828(target828, startFuel828, stations828) {
  const maxHeap828 = [];

  function push828(fuel828) {
    maxHeap828.push(fuel828);

    let index828 = maxHeap828.length - 1;

    while (index828 > 0) {
      const parent828 = Math.floor((index828 - 1) / 2);

      if (maxHeap828[parent828] >= maxHeap828[index828]) {
        break;
      }

      [maxHeap828[parent828], maxHeap828[index828]] = [
        maxHeap828[index828],
        maxHeap828[parent828],
      ];

      index828 = parent828;
    }
  }

  function pop828() {
    if (maxHeap828.length === 0) {
      return null;
    }

    const result828 = maxHeap828[0];
    const last828 = maxHeap828.pop();

    if (maxHeap828.length > 0) {
      maxHeap828[0] = last828;

      let index828 = 0;

      while (true) {
        const left828 = index828 * 2 + 1;
        const right828 = index828 * 2 + 2;

        let largest828 = index828;

        if (
          left828 < maxHeap828.length &&
          maxHeap828[left828] > maxHeap828[largest828]
        ) {
          largest828 = left828;
        }

        if (
          right828 < maxHeap828.length &&
          maxHeap828[right828] > maxHeap828[largest828]
        ) {
          largest828 = right828;
        }

        if (largest828 === index828) {
          break;
        }

        [maxHeap828[index828], maxHeap828[largest828]] = [
          maxHeap828[largest828],
          maxHeap828[index828],
        ];

        index828 = largest828;
      }
    }

    return result828;
  }

  let currentFuel828 = startFuel828;
  let previousPosition828 = 0;
  let refills828 = 0;

  for (const [position828, fuel828] of stations828) {
    currentFuel828 -= position828 - previousPosition828;

    while (currentFuel828 < 0 && maxHeap828.length > 0) {
      currentFuel828 += pop828();
      refills828++;
    }

    if (currentFuel828 < 0) {
      return -1;
    }

    push828(fuel828);
    previousPosition828 = position828;
  }

  currentFuel828 -= target828 - previousPosition828;

  while (currentFuel828 < 0 && maxHeap828.length > 0) {
    currentFuel828 += pop828();
    refills828++;
  }

  return currentFuel828 >= 0 ? refills828 : -1;
}

console.log(
  minRefuelStops828(100, 10, [
    [10, 60],
    [20, 30],
    [30, 30],
    [60, 40],
  ]),
);

// Expected Output: 2

/* =====================================================
   Challenge 829: Find the Minimum Number of
   Taps to Open to Water a Garden

   Description:
   একটি garden-এর length n দেওয়া আছে।

   Garden-এ n + 1টি tap আছে।
   প্রতিটি tap-এর একটি range দেওয়া আছে।

   ranges[i] = tap i কত দূর পর্যন্ত পানি দিতে পারে।

   পুরো garden [0, n] cover করতে minimum কতগুলো
   tap খুলতে হবে তা বের করুন।

   সম্ভব না হলে -1 return করুন।

   Greedy Algorithm ব্যবহার করুন।

   Example:
   n = 5
   ranges = [3, 4, 1, 1, 0, 0]

   Expected Output:
   1
   ===================================================== */

function minTaps829(n829, ranges829) {
  const maxReach829 = Array(n829 + 1).fill(0);

  for (let i829 = 0; i829 <= n829; i829++) {
    const left829 = Math.max(0, i829 - ranges829[i829]);

    const right829 = Math.min(n829, i829 + ranges829[i829]);

    maxReach829[left829] = Math.max(maxReach829[left829], right829);
  }

  let taps829 = 0;
  let currentEnd829 = 0;
  let farthest829 = 0;

  for (let i829 = 0; i829 < n829; i829++) {
    farthest829 = Math.max(farthest829, maxReach829[i829]);

    if (i829 === currentEnd829) {
      if (farthest829 <= currentEnd829) {
        return -1;
      }

      taps829++;
      currentEnd829 = farthest829;

      if (currentEnd829 >= n829) {
        return taps829;
      }
    }
  }

  return currentEnd829 >= n829 ? taps829 : -1;
}

console.log(minTaps829(5, [3, 4, 1, 1, 0, 0]));

// Expected Output: 1

/* =====================================================
   Challenge 830: Find the Minimum Number of
   Operations to Make Array Continuous

   Description:
   একটি integer array দেওয়া আছে।

   Array-টিকে continuous করতে minimum কতগুলো
   element পরিবর্তন করতে হবে তা বের করুন।

   Continuous array-এর শর্ত:
   1. সব element unique হবে।
   2. Maximum এবং minimum-এর difference হবে
      array length - 1।

   Example:
   nums = [4, 2, 5, 3]

   Array ইতোমধ্যে continuous।

   Expected Output:
   0

   Another Example:
   nums = [1, 2, 3, 5, 6]

   Expected Output:
   1
   ===================================================== */

function minOperations830(nums830) {
  const n830 = nums830.length;

  if (n830 <= 1) {
    return 0;
  }

  const unique830 = [...new Set(nums830)].sort((a830, b830) => a830 - b830);

  let maxUnique830 = 0;
  let right830 = 0;

  for (let left830 = 0; left830 < unique830.length; left830++) {
    while (
      right830 < unique830.length &&
      unique830[right830] < unique830[left830] + n830
    ) {
      right830++;
    }

    maxUnique830 = Math.max(maxUnique830, right830 - left830);
  }

  return n830 - maxUnique830;
}

console.log(minOperations830([4, 2, 5, 3]));

// Expected Output: 0

console.log(minOperations830([1, 2, 3, 5, 6]));

// Expected Output: 1

/* =====================================================
   END OF CHALLENGES 821–830
   ===================================================== */

/*
========================================================
JavaScript Daily Challenges: 831–840
========================================================
*/

// ------------------------------------------------------
// 831. Maximum Number of Events That Can Be Attended
// ------------------------------------------------------
/*
Description:
প্রতিটি event-এর start day এবং end day দেওয়া আছে।
এক দিনে সর্বোচ্চ একটি event attend করতে পারবেন।
সর্বোচ্চ কয়টি event attend করা সম্ভব?

Example:
events831 = [[1,2],[2,3],[3,4]]

Expected Output:
3

Approach:
Events start day অনুযায়ী sort করুন।
যে event-এর end day সবচেয়ে আগে, সেটি আগে attend করুন।
এজন্য Min Heap ব্যবহার করা হয়েছে।
*/

class MinHeap831 {
  constructor() {
    this.heap831 = [];
  }

  push831(value831) {
    this.heap831.push(value831);
    let index831 = this.heap831.length - 1;

    while (index831 > 0) {
      let parent831 = Math.floor((index831 - 1) / 2);

      if (this.heap831[parent831] <= this.heap831[index831]) break;

      [this.heap831[parent831], this.heap831[index831]] = [
        this.heap831[index831],
        this.heap831[parent831],
      ];

      index831 = parent831;
    }
  }

  pop831() {
    if (this.heap831.length === 0) return null;

    const minimum831 = this.heap831[0];
    const last831 = this.heap831.pop();

    if (this.heap831.length > 0) {
      this.heap831[0] = last831;
      let index831 = 0;

      while (true) {
        let left831 = index831 * 2 + 1;
        let right831 = index831 * 2 + 2;
        let smallest831 = index831;

        if (
          left831 < this.heap831.length &&
          this.heap831[left831] < this.heap831[smallest831]
        ) {
          smallest831 = left831;
        }

        if (
          right831 < this.heap831.length &&
          this.heap831[right831] < this.heap831[smallest831]
        ) {
          smallest831 = right831;
        }

        if (smallest831 === index831) break;

        [this.heap831[index831], this.heap831[smallest831]] = [
          this.heap831[smallest831],
          this.heap831[index831],
        ];

        index831 = smallest831;
      }
    }

    return minimum831;
  }

  size831() {
    return this.heap831.length;
  }
}

function maxEvents831(events831) {
  events831.sort((a831, b831) => a831[0] - b831[0]);

  const minHeap831 = new MinHeap831();
  let day831 = 0;
  let index831 = 0;
  let attended831 = 0;

  while (index831 < events831.length || minHeap831.size831() > 0) {
    if (minHeap831.size831() === 0) {
      day831 = Math.max(day831, events831[index831][0]);
    }

    while (index831 < events831.length && events831[index831][0] <= day831) {
      minHeap831.push831(events831[index831][1]);
      index831++;
    }

    while (minHeap831.size831() > 0 && minHeap831.heap831[0] < day831) {
      minHeap831.pop831();
    }

    if (minHeap831.size831() > 0) {
      minHeap831.pop831();
      attended831++;
      day831++;
    }
  }

  return attended831;
}

const events831 = [
  [1, 2],
  [2, 3],
  [3, 4],
];
console.log(maxEvents831(events831)); // 3

// ------------------------------------------------------
// 832. Minimum Cost to Connect All Points
// ------------------------------------------------------
/*
Description:
কিছু points-এর coordinates দেওয়া আছে।
দুটি point connect করার cost হলো Manhattan distance:

|x1 - x2| + |y1 - y2|

সব points এমনভাবে connect করতে হবে যেন সবগুলো connected থাকে
এবং total cost সর্বনিম্ন হয়।

Example:
points832 = [[0,0],[2,2],[3,10],[5,2],[7,0]]

Expected Output:
20

Approach:
Prim's Minimum Spanning Tree algorithm ব্যবহার করুন।
প্রতিবার connected points থেকে সবচেয়ে কম cost-এর
unconnected point নির্বাচন করুন।
*/

function minCostConnectPoints832(points832) {
  const size832 = points832.length;

  if (size832 <= 1) return 0;

  const visited832 = Array(size832).fill(false);
  const minDistance832 = Array(size832).fill(Infinity);

  minDistance832[0] = 0;

  let totalCost832 = 0;

  for (let count832 = 0; count832 < size832; count832++) {
    let current832 = -1;

    for (let index832 = 0; index832 < size832; index832++) {
      if (
        !visited832[index832] &&
        (current832 === -1 ||
          minDistance832[index832] < minDistance832[current832])
      ) {
        current832 = index832;
      }
    }

    visited832[current832] = true;
    totalCost832 += minDistance832[current832];

    for (let next832 = 0; next832 < size832; next832++) {
      if (!visited832[next832]) {
        const distance832 =
          Math.abs(points832[current832][0] - points832[next832][0]) +
          Math.abs(points832[current832][1] - points832[next832][1]);

        minDistance832[next832] = Math.min(
          minDistance832[next832],
          distance832,
        );
      }
    }
  }

  return totalCost832;
}

const points832 = [
  [0, 0],
  [2, 2],
  [3, 10],
  [5, 2],
  [7, 0],
];
console.log(minCostConnectPoints832(points832)); // 20

// ------------------------------------------------------
// 833. Find All Bridges in an Undirected Graph
// ------------------------------------------------------
/*
Description:
একটি undirected graph দেওয়া আছে।
এমন edge খুঁজে বের করুন যেটি remove করলে graph-এর
connected components-এর সংখ্যা বেড়ে যায়।

এই edge-গুলোকে Bridge বলা হয়।

Example:
n833 = 4
edges833 = [[0,1],[1,2],[2,0],[1,3]]

Expected Output:
[[1,3]]

Approach:
Tarjan's Algorithm ব্যবহার করুন।
Discovery time এবং lowest reachable discovery time
তুলনা করে bridge শনাক্ত করুন।
*/

function findBridges833(n833, edges833) {
  const graph833 = Array.from({ length: n833 }, () => []);

  edges833.forEach(([from833, to833], edgeId833) => {
    graph833[from833].push([to833, edgeId833]);
    graph833[to833].push([from833, edgeId833]);
  });

  const discovery833 = Array(n833).fill(-1);
  const low833 = Array(n833).fill(-1);
  const bridges833 = [];

  let timer833 = 0;

  function dfs833(node833, parentEdge833) {
    discovery833[node833] = timer833;
    low833[node833] = timer833;
    timer833++;

    for (const [neighbor833, edgeId833] of graph833[node833]) {
      if (edgeId833 === parentEdge833) continue;

      if (discovery833[neighbor833] === -1) {
        dfs833(neighbor833, edgeId833);

        low833[node833] = Math.min(low833[node833], low833[neighbor833]);

        if (low833[neighbor833] > discovery833[node833]) {
          bridges833.push([node833, neighbor833]);
        }
      } else {
        low833[node833] = Math.min(low833[node833], discovery833[neighbor833]);
      }
    }
  }

  for (let node833 = 0; node833 < n833; node833++) {
    if (discovery833[node833] === -1) {
      dfs833(node833, -1);
    }
  }

  return bridges833;
}

const n833 = 4;
const edges833 = [
  [0, 1],
  [1, 2],
  [2, 0],
  [1, 3],
];

console.log(findBridges833(n833, edges833)); // [[1, 3]]

// ------------------------------------------------------
// 834. Maximum Subarray Sum With One Deletion
// ------------------------------------------------------
/*
Description:
একটি integer array দেওয়া আছে।
একটি contiguous subarray-এর maximum sum বের করুন।
প্রয়োজনে সর্বোচ্চ একটি element delete করতে পারবেন।

Example:
numbers834 = [1, -2, 0, 3]

Expected Output:
4

Explanation:
-2 delete করলে [1, 0, 3] পাওয়া যায়।
এর sum = 4।

Approach:
দুটি DP state রাখুন:
1. কোনো element delete না করে maximum sum।
2. একটি element delete করে maximum sum।
*/

function maximumSum834(numbers834) {
  let noDelete834 = numbers834[0];
  let oneDelete834 = -Infinity;
  let answer834 = numbers834[0];

  for (let index834 = 1; index834 < numbers834.length; index834++) {
    const current834 = numbers834[index834];

    const newOneDelete834 = Math.max(noDelete834, oneDelete834 + current834);

    noDelete834 = Math.max(current834, noDelete834 + current834);

    oneDelete834 = newOneDelete834;

    answer834 = Math.max(answer834, noDelete834, oneDelete834);
  }

  return answer834;
}

const numbers834 = [1, -2, 0, 3];
console.log(maximumSum834(numbers834)); // 4

// ------------------------------------------------------
// 835. Shortest Unsorted Continuous Subarray
// ------------------------------------------------------
/*
Description:
একটি array-এর সবচেয়ে ছোট continuous অংশটি খুঁজুন,
যেটি sort করলে পুরো array sorted হয়ে যাবে।

Example:
numbers835 = [2, 6, 4, 8, 10, 9, 15]

Expected Output:
5

Explanation:
[6, 4, 8, 10, 9] অংশটি sort করলেই
পুরো array sorted হবে।

Approach:
বাম দিক থেকে maximum এবং ডান দিক থেকে minimum
track করে unsorted অংশের boundary বের করুন।
*/

function findUnsortedSubarray835(numbers835) {
  const size835 = numbers835.length;

  let left835 = -1;
  let right835 = -1;
  let maximum835 = -Infinity;
  let minimum835 = Infinity;

  for (let index835 = 0; index835 < size835; index835++) {
    if (numbers835[index835] < maximum835) {
      right835 = index835;
    } else {
      maximum835 = numbers835[index835];
    }
  }

  for (let index835 = size835 - 1; index835 >= 0; index835--) {
    if (numbers835[index835] > minimum835) {
      left835 = index835;
    } else {
      minimum835 = numbers835[index835];
    }
  }

  if (left835 === -1) return 0;

  return right835 - left835 + 1;
}

const numbers835 = [2, 6, 4, 8, 10, 9, 15];
console.log(findUnsortedSubarray835(numbers835)); // 5

// ------------------------------------------------------
// 836. Maximum Number of Courses You Can Take
// ------------------------------------------------------
/*
Description:
প্রতিটি course-এর জন্য [duration, deadline] দেওয়া আছে।
একটি course শেষ করতে তার duration সময় লাগে।
কোনো course-এর deadline পার হওয়ার পরে সেটি নেওয়া যাবে না।

সর্বোচ্চ কয়টি course complete করা সম্ভব?

Example:
courses836 = [
  [100, 200],
  [200, 1300],
  [1000, 1250],
  [2000, 3200]
]

Expected Output:
3

Approach:
Deadline অনুযায়ী sort করুন।
Course যোগ করার পর total duration deadline ছাড়িয়ে গেলে
সবচেয়ে বেশি duration-এর course বাদ দিন।
*/

function scheduleCourse836(courses836) {
  courses836.sort((a836, b836) => a836[1] - b836[1]);

  const selectedDurations836 = [];
  let totalTime836 = 0;

  for (const [duration836, deadline836] of courses836) {
    selectedDurations836.push(duration836);
    totalTime836 += duration836;

    if (totalTime836 > deadline836) {
      selectedDurations836.sort((a836, b836) => b836 - a836);

      const removed836 = selectedDurations836.shift();
      totalTime836 -= removed836;
    }
  }

  return selectedDurations836.length;
}

const courses836 = [
  [100, 200],
  [200, 1300],
  [1000, 1250],
  [2000, 3200],
];

console.log(scheduleCourse836(courses836)); // 3

// ------------------------------------------------------
// 837. Number of Subarrays With Product Less Than K
// ------------------------------------------------------
/*
Description:
একটি positive integer array এবং একটি number K দেওয়া আছে।
যেসব contiguous subarray-এর product K-এর চেয়ে ছোট,
সেগুলোর সংখ্যা বের করুন।

Example:
numbers837 = [10, 5, 2, 6]
k837 = 100

Expected Output:
8

Approach:
Sliding Window ব্যবহার করুন।
Product K-এর সমান বা বেশি হলে left pointer এগিয়ে নিন।

Note:
এই solution positive integer array-এর জন্য।
*/

function numSubarrayProductLessThanK837(numbers837, k837) {
  if (k837 <= 1) return 0;

  let left837 = 0;
  let product837 = 1;
  let count837 = 0;

  for (let right837 = 0; right837 < numbers837.length; right837++) {
    product837 *= numbers837[right837];

    while (product837 >= k837) {
      product837 /= numbers837[left837];
      left837++;
    }

    count837 += right837 - left837 + 1;
  }

  return count837;
}

const numbers837 = [10, 5, 2, 6];
const k837 = 100;

console.log(numSubarrayProductLessThanK837(numbers837, k837)); // 8

// ------------------------------------------------------
// 838. Largest Divisible Subset
// ------------------------------------------------------
/*
Description:
একটি array থেকে সবচেয়ে বড় subset তৈরি করুন,
যেখানে যেকোনো দুটি সংখ্যার মধ্যে একটি অন্যটিকে
সম্পূর্ণভাবে divide করতে পারে।

Example:
numbers838 = [1, 2, 4, 8]

Expected Output:
[1, 2, 4, 8]

Approach:
Array sort করে Dynamic Programming ব্যবহার করুন।
প্রতিটি সংখ্যার জন্য আগের divisible সংখ্যাগুলোর
সাহায্যে সবচেয়ে বড় subset তৈরি করুন।
*/

function largestDivisibleSubset838(numbers838) {
  if (numbers838.length === 0) return [];

  numbers838.sort((a838, b838) => a838 - b838);

  const size838 = numbers838.length;
  const dp838 = Array(size838).fill(1);
  const previous838 = Array(size838).fill(-1);

  let maximumIndex838 = 0;

  for (let index838 = 1; index838 < size838; index838++) {
    for (let prev838 = 0; prev838 < index838; prev838++) {
      if (
        numbers838[index838] % numbers838[prev838] === 0 &&
        dp838[prev838] + 1 > dp838[index838]
      ) {
        dp838[index838] = dp838[prev838] + 1;
        previous838[index838] = prev838;
      }
    }

    if (dp838[index838] > dp838[maximumIndex838]) {
      maximumIndex838 = index838;
    }
  }

  const result838 = [];
  let currentIndex838 = maximumIndex838;

  while (currentIndex838 !== -1) {
    result838.push(numbers838[currentIndex838]);
    currentIndex838 = previous838[currentIndex838];
  }

  return result838.reverse();
}

const numbers838 = [1, 2, 4, 8];
console.log(largestDivisibleSubset838(numbers838)); // [1, 2, 4, 8]

// ------------------------------------------------------
// 839. Implement a Fenwick Tree (Binary Indexed Tree)
// ------------------------------------------------------
/*
Description:
একটি data structure তৈরি করুন, যেটি দ্রুত:
1. কোনো index-এর value update করতে পারবে।
2. শুরু থেকে নির্দিষ্ট index পর্যন্ত sum বের করতে পারবে।
3. নির্দিষ্ট range-এর sum বের করতে পারবে।

Example:
numbers839 = [1, 2, 3, 4, 5]

prefixSum839(3) => 6
update839(2, 10) // 2 নম্বর index-এর value 10 করুন
rangeSum839(2, 4) => 17

Expected Output:
6
17

Note:
এই class-এ index 1 থেকে শুরু হবে।
*/

class FenwickTree839 {
  constructor(numbers839) {
    this.size839 = numbers839.length;
    this.tree839 = Array(this.size839 + 1).fill(0);
    this.values839 = Array(this.size839 + 1).fill(0);

    for (let index839 = 1; index839 <= this.size839; index839++) {
      this.set839(index839, numbers839[index839 - 1]);
    }
  }

  update839(index839, delta839) {
    while (index839 <= this.size839) {
      this.tree839[index839] += delta839;
      index839 += index839 & -index839;
    }
  }

  set839(index839, newValue839) {
    const delta839 = newValue839 - this.values839[index839];

    this.values839[index839] = newValue839;
    this.update839(index839, delta839);
  }

  prefixSum839(index839) {
    let sum839 = 0;

    while (index839 > 0) {
      sum839 += this.tree839[index839];
      index839 -= index839 & -index839;
    }

    return sum839;
  }

  rangeSum839(left839, right839) {
    return this.prefixSum839(right839) - this.prefixSum839(left839 - 1);
  }
}

const numbers839 = [1, 2, 3, 4, 5];
const fenwick839 = new FenwickTree839(numbers839);

console.log(fenwick839.prefixSum839(3)); // 6

fenwick839.set839(2, 10);

console.log(fenwick839.rangeSum839(2, 4)); // 17

// ------------------------------------------------------
// 840. Run Async Tasks With a Concurrency Limit
// ------------------------------------------------------
/*
Description:
আপনার কাছে একাধিক asynchronous task আছে।
একসঙ্গে সর্বোচ্চ নির্দিষ্ট সংখ্যক task চালাতে হবে।

যেমন:
৪টি task আছে, কিন্তু একসঙ্গে সর্বোচ্চ ২টি task চলতে পারবে।

Expected Output:
["Task 1", "Task 2", "Task 3", "Task 4"]

Approach:
Worker function তৈরি করুন।
প্রতিটি worker পরবর্তী available task চালাবে।
Promise.all() সব worker শেষ হওয়া পর্যন্ত অপেক্ষা করবে।

Important:
Results array-তে task-এর original order বজায় থাকবে।
*/

async function runTasksWithLimit840(taskFunctions840, limit840) {
  if (!Number.isInteger(limit840) || limit840 < 1) {
    throw new Error("Concurrency limit must be a positive integer.");
  }

  const results840 = Array(taskFunctions840.length);
  let nextIndex840 = 0;

  async function worker840() {
    while (nextIndex840 < taskFunctions840.length) {
      const currentIndex840 = nextIndex840;
      nextIndex840++;

      results840[currentIndex840] = await taskFunctions840[currentIndex840]();
    }
  }

  const workerCount840 = Math.min(limit840, taskFunctions840.length);

  const workers840 = Array.from({ length: workerCount840 }, () => worker840());

  await Promise.all(workers840);

  return results840;
}

// Example:
const tasks840 = [
  () =>
    new Promise((resolve840) => setTimeout(() => resolve840("Task 1"), 300)),
  () =>
    new Promise((resolve840) => setTimeout(() => resolve840("Task 2"), 200)),
  () =>
    new Promise((resolve840) => setTimeout(() => resolve840("Task 3"), 100)),
  () =>
    new Promise((resolve840) => setTimeout(() => resolve840("Task 4"), 150)),
];

runTasksWithLimit840(tasks840, 2).then((results840) => {
  console.log(results840);
  // ["Task 1", "Task 2", "Task 3", "Task 4"]
});

/*
========================================================
JavaScript Daily Challenges: 841–850
========================================================
*/

// ------------------------------------------------------
// 841. Minimum Flips to Make Binary String Monotone
// ------------------------------------------------------
/*
Description:
একটি binary string দেওয়া আছে, যেখানে শুধু 0 এবং 1 আছে।
String-টিকে এমনভাবে পরিবর্তন করতে হবে যেন সব 0 আগে
এবং সব 1 পরে থাকে।

প্রতিটি character flip করতে 1 operation লাগে।

Example:
binary841 = "00110"

Expected Output:
1

Explanation:
"00110" থেকে একটি 1-কে 0 করলে "00010" নয়,
সঠিকভাবে একটি 0-কে 1 করলে "00111" পাওয়া যায়।
সুতরাং minimum flips = 1।

Approach:
এখন পর্যন্ত কতগুলো 1 পেয়েছি এবং কতগুলো flip লাগছে
তা track করব।
*/

function minFlipsMonotone841(binary841) {
  let ones841 = 0;
  let flips841 = 0;

  for (const character841 of binary841) {
    if (character841 === "1") {
      ones841++;
    } else {
      flips841 = Math.min(ones841, flips841 + 1);
    }
  }

  return flips841;
}

const binary841 = "00110";

console.log(minFlipsMonotone841(binary841)); // 1

// ------------------------------------------------------
// 842. Shortest Palindrome by Adding Characters at Start
// ------------------------------------------------------
/*
Description:
একটি string-এর শুরুতে যত কম সম্ভব character যোগ করে
একটি palindrome তৈরি করুন।

Palindrome হলো এমন string, যা সামনে এবং পেছন থেকে
একইভাবে পড়া যায়।

Example:
word842 = "aacecaaa"

Expected Output:
"aaacecaaa"

Approach:
KMP prefix table ব্যবহার করে বের করব string-এর
কতটুকু অংশ শুরু থেকেই palindrome।
বাকি অংশ reverse করে সামনে যোগ করব।
*/

function shortestPalindrome842(word842) {
  const reversed842 = word842.split("").reverse().join("");
  const combined842 = word842 + "#" + reversed842;

  const lps842 = Array(combined842.length).fill(0);

  for (let index842 = 1; index842 < combined842.length; index842++) {
    let previous842 = lps842[index842 - 1];

    while (
      previous842 > 0 &&
      combined842[index842] !== combined842[previous842]
    ) {
      previous842 = lps842[previous842 - 1];
    }

    if (combined842[index842] === combined842[previous842]) {
      previous842++;
    }

    lps842[index842] = previous842;
  }

  const palindromeLength842 = lps842[combined842.length - 1];

  return reversed842.slice(0, word842.length - palindromeLength842) + word842;
}

const word842 = "aacecaaa";

console.log(shortestPalindrome842(word842)); // "aaacecaaa"

// ------------------------------------------------------
// 843. Maximum Profit in Job Scheduling
// ------------------------------------------------------
/*
Description:
প্রতিটি job-এর start time, end time এবং profit দেওয়া আছে।
একসঙ্গে overlapping job করা যাবে না।

সর্বোচ্চ কত profit অর্জন করা সম্ভব?

Example:
start843 = [1, 2, 3, 3]
end843 = [3, 4, 5, 6]
profit843 = [50, 10, 40, 70]

Expected Output:
120

Explanation:
প্রথম job থেকে 50 এবং শেষ job থেকে 70 profit পাওয়া যায়।
Total = 120।

Approach:
Jobs-গুলো end time অনুযায়ী sort করুন।
Dynamic Programming এবং Binary Search ব্যবহার করে
আগের compatible job খুঁজে বের করুন।
*/

function jobScheduling843(start843, end843, profit843) {
  const jobs843 = start843.map((startTime843, index843) => ({
    start843: startTime843,
    end843: end843[index843],
    profit843: profit843[index843],
  }));

  jobs843.sort((a843, b843) => a843.end843 - b843.end843);

  const size843 = jobs843.length;
  const dp843 = Array(size843 + 1).fill(0);

  function findPrevious843(currentIndex843) {
    let left843 = 0;
    let right843 = currentIndex843 - 1;
    let answer843 = -1;

    while (left843 <= right843) {
      const middle843 = Math.floor((left843 + right843) / 2);

      if (jobs843[middle843].end843 <= jobs843[currentIndex843].start843) {
        answer843 = middle843;
        left843 = middle843 + 1;
      } else {
        right843 = middle843 - 1;
      }
    }

    return answer843;
  }

  for (let index843 = 1; index843 <= size843; index843++) {
    const jobIndex843 = index843 - 1;
    const previousIndex843 = findPrevious843(jobIndex843);

    const includeProfit843 =
      jobs843[jobIndex843].profit843 + dp843[previousIndex843 + 1];

    const excludeProfit843 = dp843[index843 - 1];

    dp843[index843] = Math.max(includeProfit843, excludeProfit843);
  }

  return dp843[size843];
}

const start843 = [1, 2, 3, 3];
const end843 = [3, 4, 5, 6];
const profit843 = [50, 10, 40, 70];

console.log(jobScheduling843(start843, end843, profit843)); // 120

// ------------------------------------------------------
// 844. Maximum Number of Points on the Same Straight Line
// ------------------------------------------------------
/*
Description:
একটি 2D plane-এ কিছু points দেওয়া আছে।
সর্বোচ্চ কয়টি point একই straight line-এ অবস্থিত,
তা বের করুন।

Example:
points844 = [[1,1],[2,2],[3,3],[3,4]]

Expected Output:
3

Explanation:
[1,1], [2,2], [3,3] একই সরলরেখায় অবস্থিত।

Approach:
প্রতিটি point-কে anchor ধরে অন্য points-এর slope
গণনা করুন। একই slope হলে একই সরলরেখায় থাকবে।
*/

function maxPoints844(points844) {
  const size844 = points844.length;

  if (size844 <= 2) return size844;

  function gcd844(numberA844, numberB844) {
    while (numberB844 !== 0) {
      const remainder844 = numberA844 % numberB844;
      numberA844 = numberB844;
      numberB844 = remainder844;
    }

    return Math.abs(numberA844);
  }

  let answer844 = 0;

  for (let index844 = 0; index844 < size844; index844++) {
    const slopes844 = new Map();

    let duplicates844 = 0;
    let maximumSlopeCount844 = 0;

    for (
      let nextIndex844 = index844 + 1;
      nextIndex844 < size844;
      nextIndex844++
    ) {
      let deltaX844 = points844[nextIndex844][0] - points844[index844][0];

      let deltaY844 = points844[nextIndex844][1] - points844[index844][1];

      if (deltaX844 === 0 && deltaY844 === 0) {
        duplicates844++;
        continue;
      }

      const divisor844 = gcd844(Math.abs(deltaX844), Math.abs(deltaY844));

      deltaX844 /= divisor844;
      deltaY844 /= divisor844;

      if (deltaX844 < 0) {
        deltaX844 = -deltaX844;
        deltaY844 = -deltaY844;
      }

      const slope844 = `${deltaY844}/${deltaX844}`;

      const count844 = (slopes844.get(slope844) || 0) + 1;

      slopes844.set(slope844, count844);

      maximumSlopeCount844 = Math.max(maximumSlopeCount844, count844);
    }

    answer844 = Math.max(answer844, maximumSlopeCount844 + duplicates844 + 1);
  }

  return answer844;
}

const points844 = [
  [1, 1],
  [2, 2],
  [3, 3],
  [3, 4],
];

console.log(maxPoints844(points844)); // 3

// ------------------------------------------------------
// 845. Minimum Operations to Reduce X to Zero
// ------------------------------------------------------
/*
Description:
একটি positive integer array এবং X দেওয়া আছে।
প্রতিবার array-এর বাম অথবা ডান দিক থেকে একটি element
remove করতে পারবেন।

যত কম operation-এ element-গুলোর sum ঠিক X করা যায়,
সেই minimum operation সংখ্যা বের করুন।

Example:
numbers845 = [1, 1, 4, 2, 3]
x845 = 5

Expected Output:
2

Explanation:
ডান দিক থেকে 3 এবং 2 remove করলে sum = 5।
তাই operation = 2।

Approach:
পুরো array-এর sum থেকে X বাদ দিন।
তারপর সেই target sum-এর longest subarray খুঁজুন।
*/

function minOperations845(numbers845, x845) {
  const totalSum845 = numbers845.reduce(
    (sum845, number845) => sum845 + number845,
    0,
  );

  const target845 = totalSum845 - x845;

  if (target845 < 0) return -1;

  let left845 = 0;
  let currentSum845 = 0;
  let maximumLength845 = -1;

  for (let right845 = 0; right845 < numbers845.length; right845++) {
    currentSum845 += numbers845[right845];

    while (currentSum845 > target845 && left845 <= right845) {
      currentSum845 -= numbers845[left845];
      left845++;
    }

    if (currentSum845 === target845) {
      maximumLength845 = Math.max(maximumLength845, right845 - left845 + 1);
    }
  }

  return maximumLength845 === -1 ? -1 : numbers845.length - maximumLength845;
}

const numbers845 = [1, 1, 4, 2, 3];
const x845 = 5;

console.log(minOperations845(numbers845, x845)); // 2

// ------------------------------------------------------
// 846. Maximum Value of Equation
// ------------------------------------------------------
/*
Description:
Sorted points দেওয়া আছে: [x, y]।
এমন দুটি point i এবং j নির্বাচন করুন যেখানে:

i < j
xj - xi <= k

Equation:
yi + yj + xj - xi

এই equation-এর maximum value বের করুন।

Example:
points846 = [[1,3],[2,0],[5,10],[6,-10]]
k846 = 1

Expected Output:
4

Approach:
Equation-টিকে এভাবে লেখা যায়:

(yi - xi) + (yj + xj)

Deque ব্যবহার করে সবচেয়ে বড় (yi - xi) value
দ্রুত খুঁজে বের করব।
*/

function findMaxValueOfEquation846(points846, k846) {
  const deque846 = [];

  let front846 = 0;
  let answer846 = -Infinity;

  for (const [x846, y846] of points846) {
    while (
      front846 < deque846.length &&
      x846 - deque846[front846].x846 > k846
    ) {
      front846++;
    }

    if (front846 < deque846.length) {
      answer846 = Math.max(
        answer846,
        x846 + y846 + deque846[front846].value846,
      );
    }

    const currentValue846 = y846 - x846;

    while (
      deque846.length > front846 &&
      deque846[deque846.length - 1].value846 <= currentValue846
    ) {
      deque846.pop();
    }

    deque846.push({
      x846,
      value846: currentValue846,
    });
  }

  return answer846;
}

const points846 = [
  [1, 3],
  [2, 0],
  [5, 10],
  [6, -10],
];
const k846 = 1;

console.log(findMaxValueOfEquation846(points846, k846)); // 4

// ------------------------------------------------------
// 847. Implement a Segment Tree for Range Minimum Query
// ------------------------------------------------------
/*
Description:
একটি data structure তৈরি করুন, যেটি দিয়ে:

1. নির্দিষ্ট range-এর minimum value বের করতে পারবেন।
2. কোনো index-এর value update করতে পারবেন।

Example:
numbers847 = [5, 2, 6, 3, 1]

query847(1, 3) => 2
update847(2, 0)
query847(1, 3) => 0

Note:
এখানে index 0 থেকে শুরু হবে এবং query-এর
দুইটি boundary-ই included থাকবে।
*/

class SegmentTree847 {
  constructor(numbers847) {
    this.size847 = numbers847.length;
    this.tree847 = Array(this.size847 * 4).fill(Infinity);

    if (this.size847 > 0) {
      this.build847(numbers847, 1, 0, this.size847 - 1);
    }
  }

  build847(numbers847, node847, left847, right847) {
    if (left847 === right847) {
      this.tree847[node847] = numbers847[left847];
      return;
    }

    const middle847 = Math.floor((left847 + right847) / 2);

    this.build847(numbers847, node847 * 2, left847, middle847);

    this.build847(numbers847, node847 * 2 + 1, middle847 + 1, right847);

    this.tree847[node847] = Math.min(
      this.tree847[node847 * 2],
      this.tree847[node847 * 2 + 1],
    );
  }

  update847(index847, value847) {
    if (index847 < 0 || index847 >= this.size847) {
      throw new Error("Index out of range.");
    }

    this.updateNode847(1, 0, this.size847 - 1, index847, value847);
  }

  updateNode847(node847, left847, right847, index847, value847) {
    if (left847 === right847) {
      this.tree847[node847] = value847;
      return;
    }

    const middle847 = Math.floor((left847 + right847) / 2);

    if (index847 <= middle847) {
      this.updateNode847(node847 * 2, left847, middle847, index847, value847);
    } else {
      this.updateNode847(
        node847 * 2 + 1,
        middle847 + 1,
        right847,
        index847,
        value847,
      );
    }

    this.tree847[node847] = Math.min(
      this.tree847[node847 * 2],
      this.tree847[node847 * 2 + 1],
    );
  }

  query847(queryLeft847, queryRight847) {
    if (
      queryLeft847 < 0 ||
      queryRight847 >= this.size847 ||
      queryLeft847 > queryRight847
    ) {
      throw new Error("Invalid query range.");
    }

    return this.queryNode847(
      1,
      0,
      this.size847 - 1,
      queryLeft847,
      queryRight847,
    );
  }

  queryNode847(node847, left847, right847, queryLeft847, queryRight847) {
    if (queryLeft847 <= left847 && right847 <= queryRight847) {
      return this.tree847[node847];
    }

    if (right847 < queryLeft847 || left847 > queryRight847) {
      return Infinity;
    }

    const middle847 = Math.floor((left847 + right847) / 2);

    const leftMinimum847 = this.queryNode847(
      node847 * 2,
      left847,
      middle847,
      queryLeft847,
      queryRight847,
    );

    const rightMinimum847 = this.queryNode847(
      node847 * 2 + 1,
      middle847 + 1,
      right847,
      queryLeft847,
      queryRight847,
    );

    return Math.min(leftMinimum847, rightMinimum847);
  }
}

const numbers847 = [5, 2, 6, 3, 1];
const segmentTree847 = new SegmentTree847(numbers847);

console.log(segmentTree847.query847(1, 3)); // 2

segmentTree847.update847(2, 0);

console.log(segmentTree847.query847(1, 3)); // 0

// ------------------------------------------------------
// 848. Implement a TTL Cache
// ------------------------------------------------------
/*
Description:
একটি Cache তৈরি করুন যেখানে প্রতিটি value নির্দিষ্ট
সময়ের পরে automatically expired হিসেবে গণ্য হবে।

TTL = Time To Live

যে methods তৈরি করবেন:
1. set(key, value, ttl)
2. get(key)
3. delete(key)

Example:
cache848.set848("name", "Rayhan", 5000)
cache848.get848("name") => "Rayhan"

Expected Output:
Rayhan

Note:
TTL milliseconds-এ দেওয়া হবে।
Expired value get করলে undefined return করবে।
*/

class TTLCache848 {
  constructor() {
    this.cache848 = new Map();
  }

  set848(key848, value848, ttl848) {
    const expiresAt848 = Date.now() + ttl848;

    this.cache848.set(key848, {
      value848,
      expiresAt848,
    });
  }

  get848(key848) {
    const item848 = this.cache848.get(key848);

    if (!item848) {
      return undefined;
    }

    if (Date.now() >= item848.expiresAt848) {
      this.cache848.delete(key848);
      return undefined;
    }

    return item848.value848;
  }

  delete848(key848) {
    return this.cache848.delete(key848);
  }
}

const cache848 = new TTLCache848();

cache848.set848("name", "Rayhan", 5000);

console.log(cache848.get848("name")); // "Rayhan"

// ------------------------------------------------------
// 849. Retry an Async Function With Exponential Backoff
// ------------------------------------------------------
/*
Description:
কোনো asynchronous operation fail করলে সেটিকে
নির্দিষ্ট সংখ্যকবার retry করুন।

প্রতিবার ব্যর্থ হলে অপেক্ষার সময় দ্বিগুণ হবে।

Example:
প্রথম retry delay = 100ms
দ্বিতীয় retry delay = 200ms
তৃতীয় retry delay = 400ms

Expected Output:
"Success after 3 attempts"

Approach:
try/catch দিয়ে error handle করুন।
setTimeout দিয়ে delay তৈরি করুন।
*/

async function retryWithBackoff849(task849, maxAttempts849, baseDelay849) {
  for (let attempt849 = 1; attempt849 <= maxAttempts849; attempt849++) {
    try {
      return await task849();
    } catch (error849) {
      if (attempt849 === maxAttempts849) {
        throw error849;
      }

      const delay849 = baseDelay849 * 2 ** (attempt849 - 1);

      await new Promise((resolve849) => {
        setTimeout(resolve849, delay849);
      });
    }
  }
}

// Example:
let attempts849 = 0;

async function unreliableTask849() {
  attempts849++;

  if (attempts849 < 3) {
    throw new Error("Temporary failure");
  }

  return `Success after ${attempts849} attempts`;
}

retryWithBackoff849(unreliableTask849, 3, 100)
  .then((result849) => {
    console.log(result849);
    // "Success after 3 attempts"
  })
  .catch((error849) => {
    console.log(error849.message);
  });

// ------------------------------------------------------
// 850. Implement Your Own Promise.all()
// ------------------------------------------------------
/*
Description:
নিজের Promise.all() function তৈরি করুন।

একাধিক Promise গ্রহণ করবে এবং সবগুলো resolve হলে
একটি array return করবে।

যদি কোনো একটি Promise reject হয়,
তাহলে পুরো Promise reject হবে।

Example:
promises850 = [
  Promise.resolve(10),
  Promise.resolve(20),
  Promise.resolve(30)
]

Expected Output:
[10, 20, 30]

Important:
Promise যে order-এ দেওয়া হয়েছে, result-ও সেই order-এ
থাকতে হবে, resolve হওয়ার order যাই হোক না কেন।
*/

function promiseAll850(promises850) {
  return new Promise((resolve850, reject850) => {
    const promiseList850 = Array.from(promises850);

    if (promiseList850.length === 0) {
      resolve850([]);
      return;
    }

    const results850 = Array(promiseList850.length);

    let completed850 = 0;

    promiseList850.forEach((promise850, index850) => {
      Promise.resolve(promise850)
        .then((value850) => {
          results850[index850] = value850;
          completed850++;

          if (completed850 === promiseList850.length) {
            resolve850(results850);
          }
        })
        .catch((error850) => {
          reject850(error850);
        });
    });
  });
}

const promises850 = [
  Promise.resolve(10),
  Promise.resolve(20),
  Promise.resolve(30),
];

promiseAll850(promises850)
  .then((results850) => {
    console.log(results850); // [10, 20, 30]
  })
  .catch((error850) => {
    console.log(error850);
  });

/*
========================================================
JavaScript Daily Challenges: 851–860
========================================================
*/

// ------------------------------------------------------
// 851. Count Subarrays With Exactly K Distinct Integers
// ------------------------------------------------------
/*
Description:
একটি integer array এবং K দেওয়া আছে।
এমন contiguous subarray-এর সংখ্যা বের করুন,
যেগুলোতে ঠিক Kটি distinct integer রয়েছে।

Example:
numbers851 = [1, 2, 1, 2, 3]
k851 = 2

Expected Output:
7

Approach:
Exactly K distinct =
At most K distinct - At most (K - 1) distinct

Sliding Window ব্যবহার করব।
*/

function subarraysWithKDistinct851(numbers851, k851) {
  function atMostK851(limit851) {
    if (limit851 < 0) return 0;

    const frequency851 = new Map();

    let left851 = 0;
    let count851 = 0;

    for (let right851 = 0; right851 < numbers851.length; right851++) {
      const current851 = numbers851[right851];

      frequency851.set(current851, (frequency851.get(current851) || 0) + 1);

      while (frequency851.size > limit851) {
        const removed851 = numbers851[left851];

        frequency851.set(removed851, frequency851.get(removed851) - 1);

        if (frequency851.get(removed851) === 0) {
          frequency851.delete(removed851);
        }

        left851++;
      }

      count851 += right851 - left851 + 1;
    }

    return count851;
  }

  return atMostK851(k851) - atMostK851(k851 - 1);
}

const numbers851 = [1, 2, 1, 2, 3];
const k851 = 2;

console.log(subarraysWithKDistinct851(numbers851, k851)); // 7

// ------------------------------------------------------
// 852. Find K-th Smallest Pair Distance
// ------------------------------------------------------
/*
Description:
একটি array দেওয়া আছে।
প্রতিটি pair-এর absolute difference বের করলে
সেগুলোর মধ্যে K-th smallest difference কত হবে?

Example:
numbers852 = [1, 3, 1]
k852 = 1

Pair distances:
0, 2, 2

Expected Output:
0

Approach:
Array sort করুন।
Binary Search দিয়ে সম্ভাব্য distance খুঁজুন।
Sliding Window দিয়ে নির্দিষ্ট distance-এর মধ্যে
কয়টি pair আছে তা গণনা করুন।
*/

function smallestDistancePair852(numbers852, k852) {
  numbers852.sort((a852, b852) => a852 - b852);

  function countPairs852(maxDistance852) {
    let left852 = 0;
    let count852 = 0;

    for (let right852 = 0; right852 < numbers852.length; right852++) {
      while (numbers852[right852] - numbers852[left852] > maxDistance852) {
        left852++;
      }

      count852 += right852 - left852;
    }

    return count852;
  }

  let low852 = 0;
  let high852 = numbers852[numbers852.length - 1] - numbers852[0];

  while (low852 < high852) {
    const middle852 = Math.floor((low852 + high852) / 2);

    if (countPairs852(middle852) >= k852) {
      high852 = middle852;
    } else {
      low852 = middle852 + 1;
    }
  }

  return low852;
}

const numbers852 = [1, 3, 1];
const k852 = 1;

console.log(smallestDistancePair852(numbers852, k852)); // 0

// ------------------------------------------------------
// 853. Find the Longest Duplicate Substring
// ------------------------------------------------------
/*
Description:
একটি string দেওয়া আছে।
String-এর মধ্যে সবচেয়ে বড় substring খুঁজুন,
যেটি অন্তত দুইবার রয়েছে।

Example:
word853 = "banana"

Expected Output:
"ana"

Approach:
Suffix Array এবং LCP (Longest Common Prefix) ব্যবহার করুন।

প্রথমে সব suffix-এর sorted order বের করুন।
তারপর পাশাপাশি suffix-এর common prefix length গণনা করুন।
*/

function longestDupSubstring853(word853) {
  const size853 = word853.length;

  if (size853 < 2) return "";

  const suffixArray853 = Array.from(
    { length: size853 },
    (_, index853) => index853,
  );

  let ranks853 = Array.from(word853, (character853) =>
    character853.charCodeAt(0),
  );

  for (let length853 = 1; length853 < size853; length853 *= 2) {
    suffixArray853.sort((a853, b853) => {
      if (ranks853[a853] !== ranks853[b853]) {
        return ranks853[a853] - ranks853[b853];
      }

      const nextA853 =
        a853 + length853 < size853 ? ranks853[a853 + length853] : -1;

      const nextB853 =
        b853 + length853 < size853 ? ranks853[b853 + length853] : -1;

      return nextA853 - nextB853;
    });

    const newRanks853 = Array(size853).fill(0);

    for (let index853 = 1; index853 < size853; index853++) {
      const previous853 = suffixArray853[index853 - 1];
      const current853 = suffixArray853[index853];

      const previousNext853 =
        previous853 + length853 < size853
          ? ranks853[previous853 + length853]
          : -1;

      const currentNext853 =
        current853 + length853 < size853
          ? ranks853[current853 + length853]
          : -1;

      const different853 =
        ranks853[previous853] !== ranks853[current853] ||
        previousNext853 !== currentNext853;

      newRanks853[current853] =
        newRanks853[previous853] + (different853 ? 1 : 0);
    }

    ranks853 = newRanks853;
  }

  const inverse853 = Array(size853).fill(0);

  for (let index853 = 0; index853 < size853; index853++) {
    inverse853[suffixArray853[index853]] = index853;
  }

  let commonLength853 = 0;
  let maximumLength853 = 0;
  let answerIndex853 = 0;

  for (let index853 = 0; index853 < size853; index853++) {
    const suffixPosition853 = inverse853[index853];

    if (suffixPosition853 === 0) continue;

    const previousSuffix853 = suffixArray853[suffixPosition853 - 1];

    while (
      index853 + commonLength853 < size853 &&
      previousSuffix853 + commonLength853 < size853 &&
      word853[index853 + commonLength853] ===
        word853[previousSuffix853 + commonLength853]
    ) {
      commonLength853++;
    }

    if (commonLength853 > maximumLength853) {
      maximumLength853 = commonLength853;
      answerIndex853 = index853;
    }

    if (commonLength853 > 0) {
      commonLength853--;
    }
  }

  return word853.slice(answerIndex853, answerIndex853 + maximumLength853);
}

const word853 = "banana";

console.log(longestDupSubstring853(word853)); // "ana"

// ------------------------------------------------------
// 854. Minimum Cost to Hire K Workers
// ------------------------------------------------------
/*
Description:
প্রতিটি worker-এর quality এবং minimum wage দেওয়া আছে।

K জন worker hire করতে হবে।
সব worker-কে quality-এর অনুপাতে payment দিতে হবে।
প্রত্যেক worker তার minimum wage-এর চেয়ে কম পাবে না।

সর্বনিম্ন total cost বের করুন।

Example:
quality854 = [10, 20, 5]
wage854 = [70, 50, 30]
k854 = 2

Expected Output:
105

Approach:
প্রতিটি worker-এর wage / quality ratio বের করুন।
Ratio অনুযায়ী sort করুন।
Max Heap দিয়ে K জন worker-এর quality sum track করুন।
*/

class MaxHeap854 {
  constructor() {
    this.heap854 = [];
  }

  push854(value854) {
    this.heap854.push(value854);

    let index854 = this.heap854.length - 1;

    while (index854 > 0) {
      const parent854 = Math.floor((index854 - 1) / 2);

      if (this.heap854[parent854] >= this.heap854[index854]) {
        break;
      }

      [this.heap854[parent854], this.heap854[index854]] = [
        this.heap854[index854],
        this.heap854[parent854],
      ];

      index854 = parent854;
    }
  }

  pop854() {
    if (this.heap854.length === 0) return null;

    const maximum854 = this.heap854[0];
    const last854 = this.heap854.pop();

    if (this.heap854.length > 0) {
      this.heap854[0] = last854;

      let index854 = 0;

      while (true) {
        const left854 = index854 * 2 + 1;
        const right854 = index854 * 2 + 2;

        let largest854 = index854;

        if (
          left854 < this.heap854.length &&
          this.heap854[left854] > this.heap854[largest854]
        ) {
          largest854 = left854;
        }

        if (
          right854 < this.heap854.length &&
          this.heap854[right854] > this.heap854[largest854]
        ) {
          largest854 = right854;
        }

        if (largest854 === index854) break;

        [this.heap854[index854], this.heap854[largest854]] = [
          this.heap854[largest854],
          this.heap854[index854],
        ];

        index854 = largest854;
      }
    }

    return maximum854;
  }

  size854() {
    return this.heap854.length;
  }
}

function mincostToHireWorkers854(quality854, wage854, k854) {
  const workers854 = quality854.map((workerQuality854, index854) => ({
    quality854: workerQuality854,
    ratio854: wage854[index854] / workerQuality854,
  }));

  workers854.sort((a854, b854) => a854.ratio854 - b854.ratio854);

  const maxHeap854 = new MaxHeap854();

  let qualitySum854 = 0;
  let minimumCost854 = Infinity;

  for (const worker854 of workers854) {
    maxHeap854.push854(worker854.quality854);
    qualitySum854 += worker854.quality854;

    if (maxHeap854.size854() > k854) {
      qualitySum854 -= maxHeap854.pop854();
    }

    if (maxHeap854.size854() === k854) {
      const currentCost854 = qualitySum854 * worker854.ratio854;

      minimumCost854 = Math.min(minimumCost854, currentCost854);
    }
  }

  return Number(minimumCost854.toFixed(5));
}

const quality854 = [10, 20, 5];
const wage854 = [70, 50, 30];
const k854 = 2;

console.log(mincostToHireWorkers854(quality854, wage854, k854)); // 105

// ------------------------------------------------------
// 855. Shortest Path in Grid With Obstacle Elimination
// ------------------------------------------------------
/*
Description:
একটি grid দেওয়া আছে।
0 মানে empty cell এবং 1 মানে obstacle।

আপনি চারদিকে move করতে পারবেন:
Up, Down, Left, Right।

সর্বোচ্চ Kটি obstacle remove করতে পারবেন।

Top-left থেকে bottom-right যেতে minimum steps বের করুন।

Example:
grid855 = [
  [0, 0, 0],
  [1, 1, 0],
  [0, 0, 0],
  [0, 1, 1],
  [0, 0, 0]
]

k855 = 1

Expected Output:
6

Approach:
BFS ব্যবহার করুন।
প্রতিটি state-এ position এবং remaining eliminations রাখুন।
*/

function shortestPath855(grid855, k855) {
  const rows855 = grid855.length;
  const columns855 = grid855[0].length;

  if (rows855 === 1 && columns855 === 1) {
    return 0;
  }

  const directions855 = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  const visited855 = Array.from({ length: rows855 }, () =>
    Array(columns855).fill(-1),
  );

  const queue855 = [
    {
      row855: 0,
      column855: 0,
      remaining855: k855,
      steps855: 0,
    },
  ];

  visited855[0][0] = k855;

  let front855 = 0;

  while (front855 < queue855.length) {
    const current855 = queue855[front855++];

    for (const [rowMove855, columnMove855] of directions855) {
      const nextRow855 = current855.row855 + rowMove855;
      const nextColumn855 = current855.column855 + columnMove855;

      if (
        nextRow855 < 0 ||
        nextRow855 >= rows855 ||
        nextColumn855 < 0 ||
        nextColumn855 >= columns855
      ) {
        continue;
      }

      const remaining855 =
        current855.remaining855 - grid855[nextRow855][nextColumn855];

      if (remaining855 < 0) continue;

      if (nextRow855 === rows855 - 1 && nextColumn855 === columns855 - 1) {
        return current855.steps855 + 1;
      }

      if (remaining855 > visited855[nextRow855][nextColumn855]) {
        visited855[nextRow855][nextColumn855] = remaining855;

        queue855.push({
          row855: nextRow855,
          column855: nextColumn855,
          remaining855,
          steps855: current855.steps855 + 1,
        });
      }
    }
  }

  return -1;
}

const grid855 = [
  [0, 0, 0],
  [1, 1, 0],
  [0, 0, 0],
  [0, 1, 1],
  [0, 0, 0],
];

const k855 = 1;

console.log(shortestPath855(grid855, k855)); // 6

// ------------------------------------------------------
// 856. Longest Increasing Path in a Matrix
// ------------------------------------------------------
/*
Description:
একটি matrix দেওয়া আছে।
এমন একটি path খুঁজুন যেখানে প্রতিটি পরবর্তী value
আগের value-এর চেয়ে বড় হবে।

Move করতে পারবেন:
Up, Down, Left, Right।

একই cell-এ diagonal move করা যাবে না।

Example:
matrix856 = [
  [9, 9, 4],
  [6, 6, 8],
  [2, 1, 1]
]

Expected Output:
4

Explanation:
1 -> 2 -> 6 -> 9

Approach:
DFS এবং Memoization ব্যবহার করুন।
প্রতিটি cell থেকে longest increasing path cache করুন।
*/

function longestIncreasingPath856(matrix856) {
  const rows856 = matrix856.length;
  const columns856 = matrix856[0].length;

  const memo856 = Array.from({ length: rows856 }, () =>
    Array(columns856).fill(0),
  );

  const directions856 = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  function dfs856(row856, column856) {
    if (memo856[row856][column856] !== 0) {
      return memo856[row856][column856];
    }

    let maximumLength856 = 1;

    for (const [rowMove856, columnMove856] of directions856) {
      const nextRow856 = row856 + rowMove856;
      const nextColumn856 = column856 + columnMove856;

      if (
        nextRow856 >= 0 &&
        nextRow856 < rows856 &&
        nextColumn856 >= 0 &&
        nextColumn856 < columns856 &&
        matrix856[nextRow856][nextColumn856] > matrix856[row856][column856]
      ) {
        maximumLength856 = Math.max(
          maximumLength856,
          1 + dfs856(nextRow856, nextColumn856),
        );
      }
    }

    memo856[row856][column856] = maximumLength856;

    return maximumLength856;
  }

  let answer856 = 0;

  for (let row856 = 0; row856 < rows856; row856++) {
    for (let column856 = 0; column856 < columns856; column856++) {
      answer856 = Math.max(answer856, dfs856(row856, column856));
    }
  }

  return answer856;
}

const matrix856 = [
  [9, 9, 4],
  [6, 6, 8],
  [2, 1, 1],
];

console.log(longestIncreasingPath856(matrix856)); // 4

// ------------------------------------------------------
// 857. Implement a Circular Deque
// ------------------------------------------------------
/*
Description:
একটি Circular Deque তৈরি করুন।

Deque মানে Double Ended Queue।
এখানে দুই দিক থেকেই element insert এবং remove করা যায়।

Methods:
1. insertFront(value)
2. insertLast(value)
3. deleteFront()
4. deleteLast()
5. getFront()
6. getRear()
7. isEmpty()
8. isFull()

Example:
deque857 = new CircularDeque857(3)

insertLast857(10) => true
insertFront857(20) => true
getFront857() => 20
getRear857() => 10

Expected Output:
true
true
20
10
*/

class CircularDeque857 {
  constructor(capacity857) {
    this.capacity857 = capacity857;
    this.values857 = Array(capacity857);
    this.front857 = 0;
    this.count857 = 0;
  }

  insertFront857(value857) {
    if (this.isFull857()) return false;

    this.front857 = (this.front857 - 1 + this.capacity857) % this.capacity857;

    this.values857[this.front857] = value857;
    this.count857++;

    return true;
  }

  insertLast857(value857) {
    if (this.isFull857()) return false;

    const rearIndex857 = (this.front857 + this.count857) % this.capacity857;

    this.values857[rearIndex857] = value857;
    this.count857++;

    return true;
  }

  deleteFront857() {
    if (this.isEmpty857()) return false;

    this.front857 = (this.front857 + 1) % this.capacity857;

    this.count857--;

    return true;
  }

  deleteLast857() {
    if (this.isEmpty857()) return false;

    this.count857--;

    return true;
  }

  getFront857() {
    if (this.isEmpty857()) return -1;

    return this.values857[this.front857];
  }

  getRear857() {
    if (this.isEmpty857()) return -1;

    const rearIndex857 = (this.front857 + this.count857 - 1) % this.capacity857;

    return this.values857[rearIndex857];
  }

  isEmpty857() {
    return this.count857 === 0;
  }

  isFull857() {
    return this.count857 === this.capacity857;
  }
}

const deque857 = new CircularDeque857(3);

console.log(deque857.insertLast857(10)); // true
console.log(deque857.insertFront857(20)); // true
console.log(deque857.getFront857()); // 20
console.log(deque857.getRear857()); // 10

// ------------------------------------------------------
// 858. Count Grid Paths With Exactly K Turns
// ------------------------------------------------------
/*
Description:
একটি grid-এর top-left থেকে bottom-right যেতে হবে।
শুধু Right এবং Down move করা যাবে।

একটি turn তখন হবে যখন direction পরিবর্তন হবে।
যেমন:
Right -> Down = 1 turn
Down -> Right = 1 turn

ঠিক Kটি turn আছে এমন path-এর সংখ্যা বের করুন।

Example:
rows858 = 3
columns858 = 3
k858 = 1

Expected Output:
2

Explanation:
RRDD এবং DDRR
দুটিতেই ঠিক একটি turn আছে।

Approach:
Dynamic Programming ব্যবহার করুন।
প্রতিটি cell-এ শেষ move-এর direction এবং
মোট turn-এর সংখ্যা track করুন।
*/

function countPathsWithKTurns858(rows858, columns858, k858) {
  if (rows858 <= 0 || columns858 <= 0 || k858 < 0) {
    return 0;
  }

  const dp858 = Array.from({ length: rows858 }, () =>
    Array.from({ length: columns858 }, () =>
      Array.from({ length: k858 + 1 }, () => [0, 0]),
    ),
  );

  // Direction 0 = Right, Direction 1 = Down

  if (columns858 > 1) {
    dp858[0][1][0][0] = 1;
  }

  if (rows858 > 1) {
    dp858[1][0][0][1] = 1;
  }

  for (let row858 = 0; row858 < rows858; row858++) {
    for (let column858 = 0; column858 < columns858; column858++) {
      if (row858 === 0 && column858 === 0) continue;

      for (let turns858 = 0; turns858 <= k858; turns858++) {
        // Move from left to current cell.
        if (column858 > 0) {
          const previous858 = dp858[row858][column858 - 1];

          dp858[row858][column858][turns858][0] += previous858[turns858][0];

          if (turns858 > 0) {
            dp858[row858][column858][turns858][0] +=
              previous858[turns858 - 1][1];
          }
        }

        // Move from top to current cell.
        if (row858 > 0) {
          const previous858 = dp858[row858 - 1][column858];

          dp858[row858][column858][turns858][1] += previous858[turns858][1];

          if (turns858 > 0) {
            dp858[row858][column858][turns858][1] +=
              previous858[turns858 - 1][0];
          }
        }
      }
    }
  }

  if (rows858 === 1 && columns858 === 1) {
    return k858 === 0 ? 1 : 0;
  }

  return (
    dp858[rows858 - 1][columns858 - 1][k858][0] +
    dp858[rows858 - 1][columns858 - 1][k858][1]
  );
}

const rows858 = 3;
const columns858 = 3;
const k858 = 1;

console.log(countPathsWithKTurns858(rows858, columns858, k858)); // 2

// ------------------------------------------------------
// 859. Implement a Custom EventEmitter
// ------------------------------------------------------
/*
Description:
নিজের EventEmitter তৈরি করুন।

EventEmitter ব্যবহার করে কোনো event ঘটলে
এক বা একাধিক registered callback execute করা যায়।

Methods:
1. on(event, listener)
2. off(event, listener)
3. emit(event, ...args)
4. once(event, listener)

Example:
emitter859.on("hello", listener859)
emitter859.emit("hello", "Rayhan")

Expected Output:
Hello Rayhan

Approach:
Map ব্যবহার করে event এবং তার listeners সংরক্ষণ করুন।
*/

class EventEmitter859 {
  constructor() {
    this.events859 = new Map();
  }

  on(event859, listener859) {
    if (!this.events859.has(event859)) {
      this.events859.set(event859, new Set());
    }

    this.events859.get(event859).add(listener859);

    return () => this.off(event859, listener859);
  }

  off(event859, listener859) {
    const listeners859 = this.events859.get(event859);

    if (!listeners859) return false;

    const removed859 = listeners859.delete(listener859);

    if (listeners859.size === 0) {
      this.events859.delete(event859);
    }

    return removed859;
  }

  emit(event859, ...args859) {
    const listeners859 = this.events859.get(event859);

    if (!listeners859) return false;

    for (const listener859 of [...listeners859]) {
      listener859(...args859);
    }

    return true;
  }

  once(event859, listener859) {
    const wrapper859 = (...args859) => {
      this.off(event859, wrapper859);
      listener859(...args859);
    };

    this.on(event859, wrapper859);

    return () => this.off(event859, wrapper859);
  }
}

const emitter859 = new EventEmitter859();

function listener859(name859) {
  console.log(`Hello ${name859}`);
}

emitter859.on("hello", listener859);

emitter859.emit("hello", "Rayhan"); // Hello Rayhan

// ------------------------------------------------------
// 860. Implement Your Own Promise.race()
// ------------------------------------------------------
/*
Description:
নিজের Promise.race() function তৈরি করুন।

একাধিক Promise গ্রহণ করবে।
যে Promise প্রথম settle হবে, তার result return করবে।

Settle মানে:
- Resolve
- অথবা Reject

Example:
promises860 = [
  Promise.resolve("First"),
  Promise.resolve("Second")
]

Expected Output:
"First"

Important:
যে Promise প্রথম resolve অথবা reject করবে,
custom function সেই ফলাফলই দেবে।
*/

function promiseRace860(promises860) {
  return new Promise((resolve860, reject860) => {
    for (const promise860 of promises860) {
      Promise.resolve(promise860).then(
        (value860) => resolve860(value860),
        (error860) => reject860(error860),
      );
    }
  });
}

const promises860 = [
  new Promise((resolve860) => {
    setTimeout(() => resolve860("First"), 100);
  }),

  new Promise((resolve860) => {
    setTimeout(() => resolve860("Second"), 200);
  }),

  new Promise((resolve860) => {
    setTimeout(() => resolve860("Third"), 300);
  }),
];

promiseRace860(promises860)
  .then((result860) => {
    console.log(result860); // "First"
  })
  .catch((error860) => {
    console.log(error860);
  });

/*
========================================================
JavaScript Daily Challenges: 861–870
========================================================
*/

// ------------------------------------------------------
// 861. IPO: Maximize Capital
// ------------------------------------------------------
/*
Description:
আপনার কাছে কিছু project আছে।
প্রতিটি project-এর একটি required capital এবং profit আছে।

আপনি সর্বোচ্চ Kটি project complete করতে পারবেন।
কোনো project শুরু করার আগে আপনার capital তার required
capital-এর সমান বা বেশি হতে হবে।

সর্বোচ্চ final capital বের করুন।

Example:
k861 = 2
initialCapital861 = 0
profits861 = [1, 2, 3]
capital861 = [0, 1, 1]

Expected Output:
4

Explanation:
প্রথমে profit 1-এর project নিন।
তারপর profit 3-এর project নিন।
Final capital = 0 + 1 + 3 = 4।

Approach:
প্রতিটি ধাপে affordable project-গুলোর মধ্যে
সর্বোচ্চ profit-এর project নির্বাচন করুন।
*/

function maximizeCapital861(k861, initialCapital861, profits861, capital861) {
  const projects861 = profits861.map((profit861, index861) => ({
    profit861,
    capital861: capital861[index861],
  }));

  projects861.sort((a861, b861) => a861.capital861 - b861.capital861);

  const available861 = [];

  let currentCapital861 = initialCapital861;
  let projectIndex861 = 0;

  for (let count861 = 0; count861 < k861; count861++) {
    while (
      projectIndex861 < projects861.length &&
      projects861[projectIndex861].capital861 <= currentCapital861
    ) {
      available861.push(projects861[projectIndex861].profit861);
      projectIndex861++;
    }

    if (available861.length === 0) {
      break;
    }

    available861.sort((a861, b861) => b861 - a861);

    currentCapital861 += available861.shift();
  }

  return currentCapital861;
}

const k861 = 2;
const initialCapital861 = 0;
const profits861 = [1, 2, 3];
const capital861 = [0, 1, 1];

console.log(
  maximizeCapital861(k861, initialCapital861, profits861, capital861),
); // 4

// ------------------------------------------------------
// 862. Find Eventual Safe Nodes in a Directed Graph
// ------------------------------------------------------
/*
Description:
একটি directed graph দেওয়া আছে।

যে node থেকে শুরু করলে যেকোনো possible path অনুসরণ
করার পর শেষ পর্যন্ত terminal node-এ পৌঁছানো যায়,
সেটিকে Safe Node বলা হয়।

যে node থেকে cycle-এ প্রবেশের সম্ভাবনা আছে,
সেটি safe নয়।

সব safe node ascending order-এ return করুন।

Example:
graph862 = [
  [1, 2],
  [2, 3],
  [5],
  [0],
  [5],
  [],
  []
]

Expected Output:
[2, 4, 5, 6]

Approach:
DFS এবং node coloring ব্যবহার করুন।

0 = Unvisited
1 = Visiting
2 = Safe
3 = Unsafe
*/

function eventualSafeNodes862(graph862) {
  const size862 = graph862.length;
  const state862 = Array(size862).fill(0);

  function dfs862(node862) {
    if (state862[node862] === 1) return false;

    if (state862[node862] === 2) return true;

    if (state862[node862] === 3) return false;

    state862[node862] = 1;

    for (const neighbor862 of graph862[node862]) {
      if (!dfs862(neighbor862)) {
        state862[node862] = 3;
        return false;
      }
    }

    state862[node862] = 2;

    return true;
  }

  const safeNodes862 = [];

  for (let node862 = 0; node862 < size862; node862++) {
    if (dfs862(node862)) {
      safeNodes862.push(node862);
    }
  }

  return safeNodes862;
}

const graph862 = [[1, 2], [2, 3], [5], [0], [5], [], []];

console.log(eventualSafeNodes862(graph862)); // [2, 4, 5, 6]

// ------------------------------------------------------
// 863. Minimum Time to Collect All Apples in a Tree
// ------------------------------------------------------
/*
Description:
একটি tree দেওয়া আছে।
প্রতিটি node-এ apple থাকতে পারে।

আপনি node 0 থেকে যাত্রা শুরু করবেন।
সব apple collect করে আবার node 0-তে ফিরে আসতে হবে।

প্রতিটি edge পার হতে 1 second লাগে।
Minimum time বের করুন।

Example:
n863 = 7

edges863 = [
  [0, 1],
  [0, 2],
  [1, 4],
  [1, 5],
  [2, 3],
  [2, 6]
]

hasApple863 = [
  false,
  false,
  true,
  false,
  true,
  true,
  false
]

Expected Output:
8

Approach:
DFS দিয়ে প্রতিটি subtree পরীক্ষা করুন।
যে subtree-তে apple আছে, সেই subtree-এর edge
যাওয়া এবং ফেরার জন্য 2 seconds যোগ হবে।
*/

function minTimeCollectApples863(n863, edges863, hasApple863) {
  const graph863 = Array.from({ length: n863 }, () => []);

  for (const [from863, to863] of edges863) {
    graph863[from863].push(to863);
    graph863[to863].push(from863);
  }

  function dfs863(node863, parent863) {
    let totalTime863 = 0;

    for (const neighbor863 of graph863[node863]) {
      if (neighbor863 === parent863) continue;

      const childTime863 = dfs863(neighbor863, node863);

      if (childTime863 > 0 || hasApple863[neighbor863]) {
        totalTime863 += childTime863 + 2;
      }
    }

    return totalTime863;
  }

  return dfs863(0, -1);
}

const n863 = 7;

const edges863 = [
  [0, 1],
  [0, 2],
  [1, 4],
  [1, 5],
  [2, 3],
  [2, 6],
];

const hasApple863 = [false, false, true, false, true, true, false];

console.log(minTimeCollectApples863(n863, edges863, hasApple863)); // 8

// ------------------------------------------------------
// 864. Shortest Path With Alternating Colors
// ------------------------------------------------------
/*
Description:
একটি directed graph-এ Red এবং Blue দুই ধরনের edge আছে।

Node 0 থেকে প্রতিটি node-এ যাওয়ার shortest distance
বের করুন।

শর্ত:
পরপর দুটি edge-এর color একই হতে পারবে না।
অর্থাৎ Red-এর পরে Blue অথবা Blue-এর পরে Red যেতে হবে।

যে node-এ পৌঁছানো সম্ভব নয়, তার distance হবে -1।

Example:
n864 = 3

redEdges864 = [[0, 1], [1, 2]]
blueEdges864 = []

Expected Output:
[0, 1, -1]

Approach:
BFS ব্যবহার করুন।
প্রতিটি node-এর জন্য শেষ edge-এর color track করুন।
*/

function shortestAlternatingPaths864(n864, redEdges864, blueEdges864) {
  const graph864 = Array.from({ length: n864 }, () => [[], []]);

  for (const [from864, to864] of redEdges864) {
    graph864[from864][0].push(to864);
  }

  for (const [from864, to864] of blueEdges864) {
    graph864[from864][1].push(to864);
  }

  const distance864 = Array(n864).fill(-1);

  const visited864 = Array.from({ length: n864 }, () => [false, false]);

  const queue864 = [
    {
      node864: 0,
      color864: -1,
      steps864: 0,
    },
  ];

  let front864 = 0;

  distance864[0] = 0;

  while (front864 < queue864.length) {
    const current864 = queue864[front864++];

    for (let color864 = 0; color864 < 2; color864++) {
      if (color864 === current864.color864) {
        continue;
      }

      for (const neighbor864 of graph864[current864.node864][color864]) {
        if (visited864[neighbor864][color864]) {
          continue;
        }

        visited864[neighbor864][color864] = true;

        const nextSteps864 = current864.steps864 + 1;

        if (distance864[neighbor864] === -1) {
          distance864[neighbor864] = nextSteps864;
        }

        queue864.push({
          node864: neighbor864,
          color864,
          steps864: nextSteps864,
        });
      }
    }
  }

  return distance864;
}

const n864 = 3;
const redEdges864 = [
  [0, 1],
  [1, 2],
];
const blueEdges864 = [];

console.log(shortestAlternatingPaths864(n864, redEdges864, blueEdges864)); // [0, 1, -1]

// ------------------------------------------------------
// 865. Count Square Submatrices With All Ones
// ------------------------------------------------------
/*
Description:
একটি binary matrix দেওয়া আছে।
এমন সব square submatrix-এর সংখ্যা বের করুন,
যেগুলোর প্রতিটি cell-এর value 1।

শুধু 1x1 নয়, 2x2, 3x3 ইত্যাদি square-ও count করতে হবে।

Example:
matrix865 = [
  [0, 1, 1, 1],
  [1, 1, 1, 1],
  [0, 1, 1, 1]
]

Expected Output:
15

Approach:
Dynamic Programming ব্যবহার করুন।

dp[row][column] নির্দেশ করবে ওই cell-এ শেষ হওয়া
সবচেয়ে বড় all-ones square-এর size।

Current cell 1 হলে:
1 + min(top, left, diagonal)
*/

function countSquares865(matrix865) {
  const rows865 = matrix865.length;
  const columns865 = matrix865[0].length;

  const dp865 = Array.from({ length: rows865 }, () =>
    Array(columns865).fill(0),
  );

  let totalSquares865 = 0;

  for (let row865 = 0; row865 < rows865; row865++) {
    for (let column865 = 0; column865 < columns865; column865++) {
      if (matrix865[row865][column865] === 0) {
        continue;
      }

      if (row865 === 0 || column865 === 0) {
        dp865[row865][column865] = 1;
      } else {
        dp865[row865][column865] =
          1 +
          Math.min(
            dp865[row865 - 1][column865],
            dp865[row865][column865 - 1],
            dp865[row865 - 1][column865 - 1],
          );
      }

      totalSquares865 += dp865[row865][column865];
    }
  }

  return totalSquares865;
}

const matrix865 = [
  [0, 1, 1, 1],
  [1, 1, 1, 1],
  [0, 1, 1, 1],
];

console.log(countSquares865(matrix865)); // 15

// ------------------------------------------------------
// 866. Minimum Cost to Merge Stones
// ------------------------------------------------------
/*
Description:
একটি array-তে কয়েকটি stone pile-এর সংখ্যা দেওয়া আছে।

একবারে ঠিক Kটি consecutive pile merge করতে পারবেন।
Merge করার cost হবে ওই Kটি pile-এর মোট stone সংখ্যা।

সব pile একটিতে merge করার minimum cost বের করুন।

Example:
stones866 = [3, 2, 4, 1]
k866 = 2

Expected Output:
20

Explanation:
[3,2] merge করলে cost 5।
[4,1] merge করলে cost 5।
তারপর [5,5] merge করলে cost 10।
Total = 20।

Approach:
Interval Dynamic Programming ব্যবহার করুন।
প্রতিটি interval-এর minimum merge cost বের করুন।
*/

function mergeStones866(stones866, k866) {
  const size866 = stones866.length;

  if (size866 === 1) return 0;

  if ((size866 - 1) % (k866 - 1) !== 0) {
    return -1;
  }

  const prefix866 = Array(size866 + 1).fill(0);

  for (let index866 = 0; index866 < size866; index866++) {
    prefix866[index866 + 1] = prefix866[index866] + stones866[index866];
  }

  const dp866 = Array.from({ length: size866 }, () => Array(size866).fill(0));

  for (let length866 = k866; length866 <= size866; length866++) {
    for (let left866 = 0; left866 + length866 <= size866; left866++) {
      const right866 = left866 + length866 - 1;

      dp866[left866][right866] = Infinity;

      for (
        let middle866 = left866;
        middle866 < right866;
        middle866 += k866 - 1
      ) {
        dp866[left866][right866] = Math.min(
          dp866[left866][right866],
          dp866[left866][middle866] + dp866[middle866 + 1][right866],
        );
      }

      if ((length866 - 1) % (k866 - 1) === 0) {
        const intervalSum866 = prefix866[right866 + 1] - prefix866[left866];

        dp866[left866][right866] += intervalSum866;
      }
    }
  }

  return dp866[0][size866 - 1];
}

const stones866 = [3, 2, 4, 1];
const k866 = 2;

console.log(mergeStones866(stones866, k866)); // 20

// ------------------------------------------------------
// 867. Maximum Score From Performing Multiplication Operations
// ------------------------------------------------------
/*
Description:
একটি number array দেওয়া আছে।
প্রতিবার array-এর বাম অথবা ডান দিক থেকে একটি number
নিতে পারবেন।

প্রতিটি operation-এর multiplier দেওয়া আছে।

Operation-এর score:
multiplier * selected number

সব operation শেষে maximum total score বের করুন।

Example:
numbers867 = [1, 2, 3, 4, 5, 6]
multipliers867 = [3, 2, 1]

Expected Output:
14

Explanation:
প্রথমে 6 নিলে: 3 * 6 = 18
এরপর 5 নিলে: 2 * 5 = 10
এরপর 4 নিলে: 1 * 4 = 4

এটি optimal নয়।

Optimal selection:
প্রথমে 1, তারপর 6, তারপর 5
Score = 3*1 + 2*6 + 1*5 = 20

Expected Output:
20

Approach:
Dynamic Programming ব্যবহার করুন।
প্রতিটি operation-এ কতগুলো number বাম দিক থেকে
নেওয়া হয়েছে তা track করুন।
*/

function maximumScore867(numbers867, multipliers867) {
  const operationCount867 = multipliers867.length;

  const dp867 = Array.from({ length: operationCount867 + 1 }, () =>
    Array(operationCount867 + 1).fill(0),
  );

  for (
    let operation867 = operationCount867 - 1;
    operation867 >= 0;
    operation867--
  ) {
    for (let leftCount867 = operation867; leftCount867 >= 0; leftCount867--) {
      const rightIndex867 =
        numbers867.length - 1 - (operation867 - leftCount867);

      const takeLeft867 =
        multipliers867[operation867] * numbers867[leftCount867] +
        dp867[operation867 + 1][leftCount867 + 1];

      const takeRight867 =
        multipliers867[operation867] * numbers867[rightIndex867] +
        dp867[operation867 + 1][leftCount867];

      dp867[operation867][leftCount867] = Math.max(takeLeft867, takeRight867);
    }
  }

  return dp867[0][0];
}

const numbers867 = [1, 2, 3, 4, 5, 6];
const multipliers867 = [3, 2, 1];

console.log(maximumScore867(numbers867, multipliers867)); // 20

// ------------------------------------------------------
// 868. Count Subarrays With Sum Divisible by K
// ------------------------------------------------------
/*
Description:
একটি integer array এবং K দেওয়া আছে।
যেসব contiguous subarray-এর sum K দিয়ে সম্পূর্ণ
বিভাজ্য, সেগুলোর সংখ্যা বের করুন।

Example:
numbers868 = [4, 5, 0, -2, -3, 1]
k868 = 5

Expected Output:
7

Approach:
Prefix Sum এবং Hash Map ব্যবহার করুন।

যদি দুটি prefix sum-এর remainder একই হয়,
তাহলে তাদের মাঝের subarray-এর sum K দিয়ে divisible।
*/

function subarraysDivByK868(numbers868, k868) {
  const remainderCount868 = new Map();

  remainderCount868.set(0, 1);

  let prefixSum868 = 0;
  let totalCount868 = 0;

  for (const number868 of numbers868) {
    prefixSum868 += number868;

    const remainder868 = ((prefixSum868 % k868) + k868) % k868;

    const previousCount868 = remainderCount868.get(remainder868) || 0;

    totalCount868 += previousCount868;

    remainderCount868.set(remainder868, previousCount868 + 1);
  }

  return totalCount868;
}

const numbers868 = [4, 5, 0, -2, -3, 1];
const k868 = 5;

console.log(subarraysDivByK868(numbers868, k868)); // 7

// ------------------------------------------------------
// 869. Implement a Custom Curry Function
// ------------------------------------------------------
/*
Description:
একটি curry function তৈরি করুন।

Currying হলো এমন একটি technique যেখানে
একটি function-এর arguments একবারে না দিয়ে
একাধিক function call-এর মাধ্যমে দেওয়া যায়।

Example:
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = curry(add);

curriedAdd(1)(2)(3)

Expected Output:
6

Approach:
প্রতিবার যতগুলো argument পাওয়া যাবে,
সেগুলো জমা রাখুন।

প্রয়োজনীয় argument সংখ্যা পূরণ হলে
মূল function execute করুন।
*/

function curry869(function869, arity869 = function869.length) {
  function curried869(...args869) {
    if (args869.length >= arity869) {
      return function869(...args869.slice(0, arity869));
    }

    return (...nextArgs869) => {
      return curried869(...args869, ...nextArgs869);
    };
  }

  return curried869;
}

function add869(a869, b869, c869) {
  return a869 + b869 + c869;
}

const curriedAdd869 = curry869(add869);

console.log(curriedAdd869(1)(2)(3)); // 6

// Multiple arguments can also be passed together.
console.log(curriedAdd869(1, 2)(3)); // 6
console.log(curriedAdd869(1)(2, 3)); // 6

// ------------------------------------------------------
// 870. Implement Async Memoization
// ------------------------------------------------------
/*
Description:
একটি async function বারবার একই arguments দিয়ে call করলে
প্রতিবার নতুন করে কাজ না করে আগের result ব্যবহার করুন।

এই technique-কে Async Memoization বলা হয়।

Example:
একই user ID দিয়ে দুইবার call করলে
original function একবারই execute হবে।

Expected Output:
[
  { id: 101, name: "Rayhan" },
  { id: 101, name: "Rayhan" }
]

Original function calls:
1

Approach:
Map-এ arguments-এর ভিত্তিতে Promise cache করুন।
একই arguments এলে cached Promise return করুন।
কোনো Promise reject হলে cache থেকে সেটি delete করুন,
যাতে পরবর্তীতে আবার চেষ্টা করা যায়।
*/

function memoizeAsync870(asyncFunction870) {
  const cache870 = new Map();

  async function memoized870(...args870) {
    const key870 = JSON.stringify(args870);

    if (cache870.has(key870)) {
      return cache870.get(key870);
    }

    const pending870 = Promise.resolve().then(() => {
      return asyncFunction870(...args870);
    });

    cache870.set(key870, pending870);

    try {
      return await pending870;
    } catch (error870) {
      if (cache870.get(key870) === pending870) {
        cache870.delete(key870);
      }

      throw error870;
    }
  }

  memoized870.cache = cache870;

  return memoized870;
}

// Example:
let originalCalls870 = 0;

async function fetchUser870(userId870) {
  originalCalls870++;

  return {
    id: userId870,
    name: "Rayhan",
  };
}

const memoizedFetchUser870 = memoizeAsync870(fetchUser870);

Promise.all([memoizedFetchUser870(101), memoizedFetchUser870(101)]).then(
  (results870) => {
    console.log(results870);

    // [
    //   { id: 101, name: "Rayhan" },
    //   { id: 101, name: "Rayhan" }
    // ]

    console.log("Original function calls:", originalCalls870);
    // Original function calls: 1
  },
);

/*
==================================================
871. Longest Substring Where Every Character
     Appears at Least K Times
==================================================

Problem:
একটি string এবং একটি number k দেওয়া আছে।
এমন longest substring খুঁজুন যেখানে substring-এর
প্রতিটি character কমপক্ষে k বার এসেছে।

Example:
Input:
string871 = "aaabb"
k871 = 3

Expected Output:
3

Explanation:
"aaa" substring-এ 'a' ৩ বার এসেছে।

Solution:
*/

function longestSubstring871(string871, k871) {
  if (string871.length < k871) return 0;

  const frequency871 = {};

  for (const char871 of string871) {
    frequency871[char871] = (frequency871[char871] || 0) + 1;
  }

  for (let index871 = 0; index871 < string871.length; index871++) {
    const char871 = string871[index871];

    if (frequency871[char871] < k871) {
      const left871 = longestSubstring871(string871.slice(0, index871), k871);

      const right871 = longestSubstring871(string871.slice(index871 + 1), k871);

      return Math.max(left871, right871);
    }
  }

  return string871.length;
}

console.log(longestSubstring871("aaabb", 3)); // 3

/*
==================================================
872. Count Subarrays With Exactly K Odd Numbers
==================================================

Problem:
একটি integer array এবং K দেওয়া আছে।
এমন subarray-এর সংখ্যা বের করুন যেখানে
ঠিক Kটি odd number রয়েছে।

Example:
Input:
numbers872 = [1, 1, 2, 1, 1]
k872 = 3

Expected Output:
2

Explanation:
[1, 1, 2, 1] এবং [1, 2, 1, 1]

Solution:
*/

function countSubarrays872(numbers872, k872) {
  function countAtMost872(limit872) {
    let left872 = 0;
    let oddCount872 = 0;
    let total872 = 0;

    for (let right872 = 0; right872 < numbers872.length; right872++) {
      if (numbers872[right872] % 2 !== 0) {
        oddCount872++;
      }

      while (oddCount872 > limit872) {
        if (numbers872[left872] % 2 !== 0) {
          oddCount872--;
        }

        left872++;
      }

      total872 += right872 - left872 + 1;
    }

    return total872;
  }

  return countAtMost872(k872) - countAtMost872(k872 - 1);
}

console.log(countSubarrays872([1, 1, 2, 1, 1], 3)); // 2

/*
==================================================
873. Maximum Subarray Sum With Length At Least K
==================================================

Problem:
একটি integer array এবং K দেওয়া আছে।
কমপক্ষে Kটি element নিয়ে তৈরি subarray-এর
maximum sum বের করুন।

Example:
Input:
numbers873 = [1, 2, 3, -10, 4, 5]
k873 = 2

Expected Output:
9

Explanation:
[4, 5] এর sum = 9।

Solution:
*/

function maxSubarraySum873(numbers873, k873) {
  const prefix873 = [0];

  for (let index873 = 0; index873 < numbers873.length; index873++) {
    prefix873.push(prefix873[index873] + numbers873[index873]);
  }

  let minimumPrefix873 = 0;
  let maximumSum873 = -Infinity;

  for (let index873 = k873; index873 <= numbers873.length; index873++) {
    minimumPrefix873 = Math.min(minimumPrefix873, prefix873[index873 - k873]);

    maximumSum873 = Math.max(
      maximumSum873,
      prefix873[index873] - minimumPrefix873,
    );
  }

  return maximumSum873;
}

console.log(maxSubarraySum873([1, 2, 3, -10, 4, 5], 2)); // 9

/*
==================================================
874. Minimum Cost to Make a Valid Path in a Grid
==================================================

Problem:
একটি grid দেওয়া আছে। প্রতিটি cell-এর direction:

1 = Right
2 = Left
3 = Down
4 = Up

আপনি যেকোনো cell-এর direction পরিবর্তন করতে পারেন।
প্রতিটি পরিবর্তনের cost 1।

Top-left থেকে bottom-right যেতে minimum cost
বের করুন।

Example:
Input:
grid874 = [
  [1, 1, 3],
  [3, 2, 2],
  [1, 1, 4]
]

Expected Output:
0

Solution:
*/

function minGridCost874(grid874) {
  const rows874 = grid874.length;
  const cols874 = grid874[0].length;

  const directions874 = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];

  const distance874 = Array.from({ length: rows874 }, () =>
    Array(cols874).fill(Infinity),
  );

  const deque874 = [[0, 0]];
  distance874[0][0] = 0;

  let head874 = 0;

  while (head874 < deque874.length) {
    const [row874, col874] = deque874[head874++];

    for (let dir874 = 0; dir874 < 4; dir874++) {
      const nextRow874 = row874 + directions874[dir874][0];
      const nextCol874 = col874 + directions874[dir874][1];

      if (
        nextRow874 < 0 ||
        nextRow874 >= rows874 ||
        nextCol874 < 0 ||
        nextCol874 >= cols874
      ) {
        continue;
      }

      const cost874 = grid874[row874][col874] === dir874 + 1 ? 0 : 1;
      const newDistance874 = distance874[row874][col874] + cost874;

      if (newDistance874 < distance874[nextRow874][nextCol874]) {
        distance874[nextRow874][nextCol874] = newDistance874;

        if (cost874 === 0) {
          deque874.splice(head874, 0, [nextRow874, nextCol874]);
        } else {
          deque874.push([nextRow874, nextCol874]);
        }
      }
    }
  }

  return distance874[rows874 - 1][cols874 - 1];
}

console.log(
  minGridCost874([
    [1, 1, 3],
    [3, 2, 2],
    [1, 1, 4],
  ]),
); // 0

/*
==================================================
875. Number of Ways to Arrive at Destination
==================================================

Problem:
একটি weighted undirected graph দেওয়া আছে।
Node 0 থেকে শেষ node পর্যন্ত shortest distance
পৌঁছানোর কতগুলো আলাদা উপায় আছে তা বের করুন।

Example:
Input:
n875 = 7
roads875 = [
  [0, 6, 7],
  [0, 1, 2],
  [1, 2, 3],
  [1, 3, 3],
  [6, 3, 3],
  [3, 5, 1],
  [6, 5, 1],
  [2, 5, 1],
  [0, 4, 5],
  [4, 6, 2]
]

Expected Output:
4

Solution:
*/

function countShortestWays875(n875, roads875) {
  const MOD875 = 1000000007;

  const graph875 = Array.from({ length: n875 }, () => []);

  for (const [from875, to875, weight875] of roads875) {
    graph875[from875].push([to875, weight875]);
    graph875[to875].push([from875, weight875]);
  }

  const distance875 = Array(n875).fill(Infinity);
  const ways875 = Array(n875).fill(0);
  const visited875 = Array(n875).fill(false);

  distance875[0] = 0;
  ways875[0] = 1;

  for (let count875 = 0; count875 < n875; count875++) {
    let current875 = -1;

    for (let node875 = 0; node875 < n875; node875++) {
      if (
        !visited875[node875] &&
        (current875 === -1 || distance875[node875] < distance875[current875])
      ) {
        current875 = node875;
      }
    }

    if (current875 === -1 || distance875[current875] === Infinity) {
      break;
    }

    visited875[current875] = true;

    for (const [next875, weight875] of graph875[current875]) {
      const newDistance875 = distance875[current875] + weight875;

      if (newDistance875 < distance875[next875]) {
        distance875[next875] = newDistance875;
        ways875[next875] = ways875[current875];
      } else if (newDistance875 === distance875[next875]) {
        ways875[next875] = (ways875[next875] + ways875[current875]) % MOD875;
      }
    }
  }

  return ways875[n875 - 1];
}

console.log(
  countShortestWays875(7, [
    [0, 6, 7],
    [0, 1, 2],
    [1, 2, 3],
    [1, 3, 3],
    [6, 3, 3],
    [3, 5, 1],
    [6, 5, 1],
    [2, 5, 1],
    [0, 4, 5],
    [4, 6, 2],
  ]),
); // 4

/*
==================================================
876. Maximum Achievable Transfer Requests
==================================================

Problem:
একটি শহরে nটি building আছে।
প্রতিটি request [from, to] একটি building থেকে
অন্য building-এ transfer বোঝায়।

যতগুলো সম্ভব request গ্রহণ করুন, তবে সব building-এর
net incoming এবং outgoing transfer সমান হতে হবে।

Example:
Input:
n876 = 3
requests876 = [
  [0, 0],
  [1, 2],
  [2, 1],
  [0, 1],
  [1, 0]
]

Expected Output:
5

Solution:
*/

function maxTransferRequests876(n876, requests876) {
  const balance876 = Array(n876).fill(0);
  let maximum876 = 0;

  function backtrack876(index876, accepted876) {
    if (index876 === requests876.length) {
      if (balance876.every((value876) => value876 === 0)) {
        maximum876 = Math.max(maximum876, accepted876);
      }

      return;
    }

    const [from876, to876] = requests876[index876];

    // Request গ্রহণ করা
    balance876[from876]--;
    balance876[to876]++;

    backtrack876(index876 + 1, accepted876 + 1);

    // আগের balance ফিরিয়ে আনা
    balance876[from876]++;
    balance876[to876]--;

    // Request গ্রহণ না করা
    backtrack876(index876 + 1, accepted876);
  }

  backtrack876(0, 0);

  return maximum876;
}

console.log(
  maxTransferRequests876(3, [
    [0, 0],
    [1, 2],
    [2, 1],
    [0, 1],
    [1, 0],
  ]),
); // 5

/*
==================================================
877. Longest Substring With Even Vowel Counts
==================================================

Problem:
একটি lowercase string দেওয়া আছে।
এমন longest substring-এর length বের করুন যেখানে
প্রতিটি vowel (a, e, i, o, u) জোড় সংখ্যকবার এসেছে।

Example:
Input:
string877 = "eleetminicoworoep"

Expected Output:
13

Solution:
*/

function longestEvenVowels877(string877) {
  const vowelIndex877 = {
    a: 0,
    e: 1,
    i: 2,
    o: 3,
    u: 4,
  };

  const firstSeen877 = new Map();
  firstSeen877.set(0, -1);

  let mask877 = 0;
  let maximum877 = 0;

  for (let index877 = 0; index877 < string877.length; index877++) {
    const char877 = string877[index877];

    if (vowelIndex877[char877] !== undefined) {
      mask877 ^= 1 << vowelIndex877[char877];
    }

    if (firstSeen877.has(mask877)) {
      maximum877 = Math.max(maximum877, index877 - firstSeen877.get(mask877));
    } else {
      firstSeen877.set(mask877, index877);
    }
  }

  return maximum877;
}

console.log(longestEvenVowels877("eleetminicoworoep")); // 13

/*
==================================================
878. Implement Custom Promise.any()
==================================================

Problem:
নিজের Promise.any() function তৈরি করুন।

Promise.any() একাধিক promise-এর মধ্যে প্রথম
fulfilled promise-এর result return করবে।

যদি সব promise reject হয়, তাহলে AggregateError
throw করবে।

Example:
Input:
promises878 = [
  Promise.reject("Error 1"),
  Promise.resolve("Success"),
  Promise.reject("Error 2")
]

Expected Output:
"Success"

Solution:
*/

function promiseAny878(promises878) {
  return new Promise((resolve878, reject878) => {
    const errors878 = [];
    let rejectedCount878 = 0;

    const promiseList878 = Array.from(promises878);

    if (promiseList878.length === 0) {
      reject878(new AggregateError([], "All promises were rejected"));
      return;
    }

    promiseList878.forEach((promise878, index878) => {
      Promise.resolve(promise878)
        .then(resolve878)
        .catch((error878) => {
          errors878[index878] = error878;
          rejectedCount878++;

          if (rejectedCount878 === promiseList878.length) {
            reject878(
              new AggregateError(errors878, "All promises were rejected"),
            );
          }
        });
    });
  });
}

const promises878 = [
  Promise.reject("Error 1"),
  Promise.resolve("Success"),
  Promise.reject("Error 2"),
];

promiseAny878(promises878)
  .then((result878) => console.log(result878))
  .catch((error878) => console.log(error878.errors));

/*
==================================================
879. Implement Deep Equality Function
==================================================

Problem:
দুটি value compare করার জন্য deepEqual function
তৈরি করুন।

শুধু reference নয়, nested object এবং array-এর
ভেতরের values-ও compare করতে হবে।

Example:
Input:
objectA879 = {
  name: "Rayhan",
  skills: ["JavaScript", "React"]
};

objectB879 = {
  name: "Rayhan",
  skills: ["JavaScript", "React"]
};

Expected Output:
true

Solution:
*/

function deepEqual879(valueA879, valueB879) {
  if (Object.is(valueA879, valueB879)) {
    return true;
  }

  if (
    valueA879 === null ||
    valueB879 === null ||
    typeof valueA879 !== "object" ||
    typeof valueB879 !== "object"
  ) {
    return false;
  }

  if (Array.isArray(valueA879) !== Array.isArray(valueB879)) {
    return false;
  }

  const keysA879 = Object.keys(valueA879);
  const keysB879 = Object.keys(valueB879);

  if (keysA879.length !== keysB879.length) {
    return false;
  }

  for (const key879 of keysA879) {
    if (!Object.hasOwn(valueB879, key879)) {
      return false;
    }

    if (!deepEqual879(valueA879[key879], valueB879[key879])) {
      return false;
    }
  }

  return true;
}

const objectA879 = {
  name: "Rayhan",
  skills: ["JavaScript", "React"],
};

const objectB879 = {
  name: "Rayhan",
  skills: ["JavaScript", "React"],
};

console.log(deepEqual879(objectA879, objectB879)); // true

/*
==================================================
880. Implement a GroupBy Utility
==================================================

Problem:
একটি array এবং grouping function দেওয়া আছে।
একই key-এর values-গুলোকে একটি group-এ রাখুন।

Example:
Input:
users880 = [
  { name: "Rayhan", role: "Developer" },
  { name: "Karim", role: "Designer" },
  { name: "Rahim", role: "Developer" }
]

Expected Output:
{
  Developer: [
    { name: "Rayhan", role: "Developer" },
    { name: "Rahim", role: "Developer" }
  ],
  Designer: [
    { name: "Karim", role: "Designer" }
  ]
}

Solution:
*/

function groupBy880(array880, callback880) {
  return array880.reduce((groups880, item880, index880) => {
    const key880 = callback880(item880, index880);

    if (!Object.hasOwn(groups880, key880)) {
      groups880[key880] = [];
    }

    groups880[key880].push(item880);

    return groups880;
  }, {});
}

const users880 = [
  { name: "Rayhan", role: "Developer" },
  { name: "Karim", role: "Designer" },
  { name: "Rahim", role: "Developer" },
];

console.log(groupBy880(users880, (user880) => user880.role));

/*
Expected grouped keys:
Developer
Designer
*/
