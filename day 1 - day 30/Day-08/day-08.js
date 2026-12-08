
// ==========================================
// DAY 08 - JAVASCRIPT INTERVIEW PREPARATION
// TOPIC: SCOPE, HOISTING & TDZ
// ==========================================


// Q1. GLOBAL SCOPE

var age = 22;

function showAge() {
  console.log(age);
}

showAge(); // 22


// Q2. FUNCTION SCOPE

function checkAge() {
  let userAge = 25;
  console.log(userAge); // 25
}

checkAge();

// console.log(userAge);
// ReferenceError: userAge is not defined


// Q3. BLOCK SCOPE

{
  let name = "Krish";
  const city = "Kolkata";

  console.log(name); // Krish
  console.log(city); // Kolkata
}

// console.log(name);
// ReferenceError

// console.log(city);
// ReferenceError


// Q4. VAR vs LET vs CONST

// var: can be redeclared and reassigned
var marks = 80;
marks = 90;
var marks = 95;

console.log(marks); // 95


// let: can be reassigned but not redeclared
let score = 70;
score = 85;

console.log(score); // 85


// const: cannot be reassigned
const course = "MERN Stack";

console.log(course); // MERN Stack

// course = "React";
// TypeError


// Q5. HOISTING

console.log(user); // undefined

var user = "Krish";

// JavaScript hoists the var declaration,
// but the assignment happens later.


// Q6. TEMPORAL DEAD ZONE (TDZ)

// console.log(cityName);
// ReferenceError

let cityName = "Kolkata";

console.log(cityName); // Kolkata


// Q7. PRACTICAL SCOPE QUESTION

var x = 10;

function test() {
  var x = 20;
  console.log(x); // 20
}

test();

console.log(x); // 10


// ==========================================
// EXTRA REVISION: THREE COMMON RESULTS
// ==========================================


// 1. undefined
let value;
console.log(value); // undefined


// 2. ReferenceError
// console.log(unknownVariable);


// 3. TypeError
const total = 100;
// total = 200;


// 4. TypeError: invalid method for value
let count = 10;
// console.log(count.toUpperCase());


// 5. null is a value, not an error
let result = null;
console.log(result); // null


// ==========================================
// DAY 08 - JAVASCRIPT REVISION QUIZ
// TOPIC: ReferenceError, TypeError & undefined
// SCORE: 7/10
// ==========================================


// Q1. What is the output?
// let age;
// console.log(age);
//
// A. ReferenceError
// B. TypeError
// C. undefined
// D. null
//
// ANSWER: C - undefined
// Reason: Variable exists but has no assigned value.


// Q2. What happens here?
// console.log(city);
//
// A. undefined
// B. TypeError
// C. ReferenceError
// D. null
//
// ANSWER: C - ReferenceError
// Reason: city has not been declared.


// Q3. What happens?
// const score = 50;
// score = 90;
//
// A. undefined
// B. ReferenceError
// C. 90
// D. TypeError
//
// ANSWER: D - TypeError
// Reason: A const variable cannot be reassigned.


// Q4. What happens?
// function welcome() {
//   let message = "Hello";
// }
// console.log(message);
//
// A. Hello
// B. undefined
// C. TypeError
// D. ReferenceError
//
// ANSWER: D - ReferenceError
// Reason: message is inside function scope.


// Q5. What is printed?
// console.log(user);
// var user = "Krish";
//
// A. ReferenceError
// B. Krish
// C. undefined
// D. TypeError
//
// ANSWER: C - undefined
// Reason: var declaration is hoisted, but assignment
// happens after the console.log.


// Q6. What happens?
// let count = 10;
// console.log(count.toUpperCase());
//
// A. TypeError
// B. ReferenceError
// C. undefined
// D. 10
//
// ANSWER: A - TypeError
// Reason: toUpperCase() is a string method.
// count contains a number.


// Q7. What happens?
// console.log(name);
// let name = "Krish";
//
// A. ReferenceError
// B. undefined
// C. Krish
// D. TypeError
//
// ANSWER: A - ReferenceError
// Reason: let is in the Temporal Dead Zone
// before initialization.


// Q8. What is the result?
// let result = null;
// console.log(result);
//
// A. undefined
// B. TypeError
// C. null
// D. ReferenceError
//
// ANSWER: C - null
// Reason: null is an explicitly assigned value.


// Q9. What happens?
// let person;
// console.log(person.age);
//
// A. undefined
// B. TypeError
// C. ReferenceError
// D. null
//
// ANSWER: B - TypeError
// Reason: person is undefined. You cannot access
// a property on an undefined value.


// Q10. Which statement is correct?
//
// A. undefined is always an error.
// B. ReferenceError happens when a variable is
//    declared without a value.
// C. All three mean the same thing.
// D. TypeError happens when an operation is
//    invalid for a value.
//
// ANSWER: D
// Reason: TypeError occurs when an operation is
// not valid for the given value.


// ==========================================
// DAY 08 QUIZ RESULT
// ==========================================
//
// Total Questions: 10
// Correct Answers: 7
// Incorrect Answers: 3
// Score: 7/10
//
// REVISION REQUIRED:
// Q7 - Temporal Dead Zone / ReferenceError
// Q8 - null is a value
// Q9 - Accessing a property on undefined
//
// ==========================================
