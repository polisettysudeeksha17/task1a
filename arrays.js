
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
           11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

console.log("Original Array:", arr);

// Add element at front using unshift()
arr.unshift(0);
console.log("After unshift:", arr);

// Add element at last using push()
arr.push(21);
console.log("After push:", arr);

// Remove element from front using shift()
arr.shift();
console.log("After shift:", arr);

// Remove element from last using pop()
arr.pop();
console.log("After pop:", arr);

// Find sum using reduce()
let sum = arr.reduce((a, b) => a + b, 0);
console.log("Sum:", sum);

// Find maximum value using reduce()
let max = arr.reduce((a, b) => a > b ? a : b);
console.log("Maximum:", max);

// Remove duplicates using filter() and indexOf()
let numbers = [1, 2, 3, 2, 4, 5, 3, 6, 1];

let unique = numbers.filter((value, index) =>
    numbers.indexOf(value) === index
);

console.log("Original:", numbers);
console.log("Without Duplicates:", unique);