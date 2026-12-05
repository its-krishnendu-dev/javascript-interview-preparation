
/*
========================================
DAY 5 - JAVASCRIPT INTERVIEW PREPARATION
Topic: JavaScript Array Methods
========================================

1. map()
2. filter()
3. reduce()
4. find()
5. some()
6. every()
7. forEach()
*/


// ======================================
// Q1. Double every number using map()
// ======================================

let numbers1 = [1, 2, 3, 4, 5];

let double = numbers1.map((num) => {
  return num * 2;
});

console.log("Q1 - Double Numbers:", double);
// Output: [2, 4, 6, 8, 10]


// ======================================
// Q2. Find even numbers using filter()
// ======================================

let numbers2 = [10, 15, 20, 25, 30];

let evenNum = numbers2.filter((num) => {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
});

console.log("Q2 - Even Numbers:", evenNum);
// Output: [10, 20, 30]


// ======================================
// Q3. Find the sum using reduce()
// ======================================

let numbers3 = [10, 20, 30, 40];

let sum = numbers3.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);

console.log("Q3 - Sum:", sum);
// Output: 100


// ======================================
// Q4. Find first number greater than 50
// using find()
// ======================================

let numbers4 = [10, 25, 60, 80, 100];

let greaterNum = numbers4.find((num) => {
  if (num > 50) {
    return true;
  } else {
    return false;
  }
});

console.log("Q4 - First Number Greater Than 50:", greaterNum);
// Output: 60


// ======================================
// Q5. Check if at least one number is even
// using some()
// ======================================

let numbers5 = [1, 3, 5, 8];

let oneNumIsEven = numbers5.some((num) => {
  if (num % 2 === 0) {
    return true;
  }
});

console.log("Q5 - Is Any Number Even?", oneNumIsEven);
// Output: true


// ======================================
// Q6. Check if all numbers are positive
// using every()
// ======================================

let numbers6 = [2, 4, 6, 8];

let positiveNum = numbers6.every((num) => {
  if (num > 0) {
    return true;
  } else {
    return false;
  }
});

console.log("Q6 - Are All Numbers Positive?", positiveNum);
// Output: true


// ======================================
// Q7. Print every element using forEach()
// ======================================

let languages = ["JavaScript", "React", "HTML", "CSS"];

languages.forEach((language) => {
  console.log("Q7 - Language:", language);
});

// Output:
// JavaScript
// React
// HTML
// CSS


/*
========================================
DAY 5 - KEY LEARNINGS
========================================

map()     : Creates a new transformed array.
filter()  : Returns elements matching a condition.
reduce()  : Reduces array values to one result.
find()    : Returns the first matching element.
some()    : Checks if at least one element matches.
every()   : Checks if all elements match.
forEach() : Performs an action for every element.

========================================
END OF DAY 5
========================================
*/
