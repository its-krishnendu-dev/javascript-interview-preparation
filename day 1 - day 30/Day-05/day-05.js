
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


/*
========================================
DAY 5 - JAVASCRIPT ARRAY METHODS QUIZ
========================================

Q1. Which method creates a new array by
transforming every element?
A. filter()
B. map()
C. find()
D. forEach()
Answer: B

Q2. What is the output?
const numbers = [2, 4, 6];
const result = numbers.map(num => num * 2);
console.log(result);

A. [2, 4, 6]
B. [4, 8, 12]
C. [2, 8, 18]
D. undefined
Answer: B

Q3. Which method returns a new array containing
only elements that pass a condition?
A. map()
B. reduce()
C. filter()
D. find()
Answer: C

Q4. What does reduce() commonly produce?
A. One accumulated result
B. A boolean only
C. The first matching element
D. An unchanged array
Answer: A

Q5. What is the output?
const numbers = [10, 20, 30];
const result = numbers.find(num => num > 15);
console.log(result);

A. 10
B. 20
C. 30
D. [20, 30]
Answer: B

Q6. What does some() return?
A. A new array
B. A number
C. A boolean
D. An object
Answer: C

Q7. What does every() check?
A. Whether at least one element matches
B. Whether all elements pass a condition
C. Whether the array is empty
D. Whether elements are strings
Answer: B

Q8. What does forEach() return?
A. A new array
B. The first element
C. undefined
D. true
Answer: C

Q9. Which method is best for calculating
the total of all numbers in an array?
A. reduce()
B. find()
C. some()
D. includes()
Answer: A

Q10. Which method is best for checking
whether at least one number is even?
A. every()
B. some()
C. map()
D. forEach()
Answer: B

========================================
DAY 5 REVISION
Topics: map(), filter(), reduce(),
find(), some(), every(), forEach().

Recorded Quiz Score: 9/10
Missed concept: find() returns the first
matching element. For [10, 20, 30] and
num > 15, the result is 20.
========================================
*/
