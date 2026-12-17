
// ============================================================
// DAY 15 - JAVASCRIPT INTERVIEW PREPARATION
// Topic: JavaScript ES6+ Features
// ============================================================


// ============================================================
// LESSON 1 - LET, CONST AND VAR
// ============================================================

// var: Function-scoped, can be redeclared and reassigned.
var lesson1StudentName = "Krish";
var lesson1StudentName = "Rahul";
lesson1StudentName = "Amit";

console.log(lesson1StudentName); // Amit

// let: Block-scoped, can be reassigned but not redeclared.
let lesson1StudentAge = 25;
lesson1StudentAge = 26;

console.log(lesson1StudentAge); // 26

// const: Block-scoped, cannot be reassigned.
const lesson1Course = "MERN";

console.log(lesson1Course); // MERN

// const object properties can still be modified.
const lesson1Student = {
  name: "Krish",
  age: 25
};

lesson1Student.age = 26;

console.log(lesson1Student.age); // 26

// Best practice:
// Use const by default.
// Use let when reassignment is needed.
// Avoid var in modern JavaScript.


// ============================================================
// LESSON 2 - ARROW FUNCTIONS
// ============================================================

// Traditional function
function lesson2Greet(name) {
  return "Hello " + name;
}

console.log(lesson2Greet("Krish")); // Hello Krish

// Arrow function
const lesson2GreetUser = (userName) => {
  return `Hello ${userName}`;
};

console.log(lesson2GreetUser("Krish")); // Hello Krish

// Implicit return
const lesson2Add = (firstNumber, secondNumber) =>
  firstNumber + secondNumber;

console.log(lesson2Add(10, 20)); // 30

// One parameter: parentheses can be omitted.
const lesson2Square = number => number * number;

console.log(lesson2Square(5)); // 25

// Arrow functions do not have their own this.
// They inherit this from their surrounding scope.


// ============================================================
// LESSON 3 - TEMPLATE LITERALS
// ============================================================

// Template literals use backticks (`).
// ${} is used for variable interpolation.

const lesson3UserName = "Krish";
const lesson3UserAge = 25;

const lesson3Message =
  `My name is ${lesson3UserName} and I am ${lesson3UserAge} years old.`;

console.log(lesson3Message);
// My name is Krish and I am 25 years old.

// Expressions inside template literals
const lesson3FirstNumber = 10;
const lesson3SecondNumber = 20;

console.log(
  `Total: ${lesson3FirstNumber + lesson3SecondNumber}`
); // Total: 30

// Multiline strings
const lesson3Details = `
Name: Krish
Course: MERN
Age: 25
`;

console.log(lesson3Details);


// ============================================================
// LESSON 4 - DESTRUCTURING
// ============================================================

// Array destructuring
const lesson4Fruits = ["Apple", "Banana", "Mango"];

const [
  lesson4FirstFruit,
  lesson4SecondFruit,
  lesson4ThirdFruit
] = lesson4Fruits;

console.log(lesson4FirstFruit);  // Apple
console.log(lesson4SecondFruit); // Banana
console.log(lesson4ThirdFruit);  // Mango

// Skipping array elements
const lesson4Numbers = [10, 20, 30];

const [
  lesson4FirstNumber,
  ,
  lesson4ThirdNumber
] = lesson4Numbers;

console.log(lesson4FirstNumber); // 10
console.log(lesson4ThirdNumber); // 30

// Object destructuring
const lesson4User = {
  userName: "Krish",
  userAge: 25,
  userCourse: "MERN"
};

const {
  userName: lesson4ExtractedName,
  userAge: lesson4ExtractedAge,
  userCourse: lesson4ExtractedCourse
} = lesson4User;

console.log(lesson4ExtractedName);   // Krish
console.log(lesson4ExtractedAge);    // 25
console.log(lesson4ExtractedCourse); // MERN

// Destructuring in function parameters
function lesson4ShowUser({ userName, userCourse }) {
  console.log(`${userName} is learning ${userCourse}`);
}

lesson4ShowUser(lesson4User);
// Krish is learning MERN


// ============================================================
// LESSON 5 - SPREAD OPERATOR
// ============================================================

// Spread expands array elements.

const lesson5OldFruits = ["Apple", "Banana"];

const lesson5NewFruits = [
  ...lesson5OldFruits,
  "Mango",
  "Orange"
];

console.log(lesson5NewFruits);
// ["Apple", "Banana", "Mango", "Orange"]

// Copying an array
const lesson5OriginalNumbers = [10, 20, 30];

const lesson5CopiedNumbers = [...lesson5OriginalNumbers];

console.log(lesson5CopiedNumbers); // [10, 20, 30]

// Spread with objects
const lesson5OldUser = {
  name: "Krish",
  age: 25
};

const lesson5UpdatedUser = {
  ...lesson5OldUser,
  city: "Kolkata"
};

console.log(lesson5UpdatedUser);
// { name: "Krish", age: 25, city: "Kolkata" }

// Updating an object property
const lesson5UpdatedStudent = {
  ...lesson5OldUser,
  age: 26
};

console.log(lesson5UpdatedStudent);
// { name: "Krish", age: 26 }

// Spread creates a shallow copy, not a deep copy.


// ============================================================
// LESSON 6 - REST PARAMETERS
// ============================================================

// Rest collects multiple arguments into an array.
// Rest parameter must be the last parameter.

function lesson6CalculateTotal(...prices) {
  let total = 0;

  for (const price of prices) {
    total += price;
  }

  return total;
}

console.log(lesson6CalculateTotal(100, 200, 300));
// 600

// Normal parameter with Rest parameter
function lesson6StudentDetails(studentName, ...subjects) {
  console.log("Name:", studentName);
  console.log("Subjects:", subjects);
}

lesson6StudentDetails(
  "Krish",
  "JavaScript",
  "React",
  "Node.js"
);

// Output:
// Name: Krish
// Subjects: ["JavaScript", "React", "Node.js"]


// ============================================================
// LESSON 7 - DEFAULT PARAMETERS
// ============================================================

// Default values are used when an argument is omitted
// or explicitly passed as undefined.

function lesson7Greet(name = "Guest") {
  return `Hello ${name}`;
}

console.log(lesson7Greet("Krish")); // Hello Krish
console.log(lesson7Greet());        // Hello Guest

// Multiple default parameters
function lesson7CalculatePrice(price, tax = 10) {
  return price + (price * tax / 100);
}

console.log(lesson7CalculatePrice(1000));    // 1100
console.log(lesson7CalculatePrice(1000, 5)); // 1050

// null does not trigger a default parameter.
function lesson7ShowName(name = "Guest") {
  console.log(name);
}

lesson7ShowName(null); // null


// ============================================================
// LESSON 8 - ENHANCED OBJECT LITERALS
// ============================================================

// Property shorthand
const lesson8StudentName = "Krish";
const lesson8StudentAge = 25;

const lesson8StudentInfo = {
  lesson8StudentName,
  lesson8StudentAge
};

console.log(lesson8StudentInfo);

// Method shorthand
const lesson8Employee = {
  name: "Krish",

  showDetails() {
    console.log(`Employee: ${this.name}`);
  }
};

lesson8Employee.showDetails(); // Employee: Krish

// Computed property names
const lesson8PropertyName = "city";

const lesson8EmployeeDetails = {
  [lesson8PropertyName]: "Kolkata"
};

console.log(lesson8EmployeeDetails.city); // Kolkata


// ============================================================
// LESSON 9 - OPTIONAL CHAINING
// ============================================================

// Optional chaining (?.) safely accesses a property
// when an intermediate value may be null or undefined.

const lesson9UserDetails = {
  userName: "Krish"
};

console.log(lesson9UserDetails.address?.city);
// undefined (no error)

// Nested optional chaining
const lesson9StudentDetails = {
  studentName: "Krish",
  address: {
    city: "Kolkata"
  }
};

console.log(lesson9StudentDetails.address?.city);
// Kolkata

console.log(lesson9StudentDetails.contact?.phone);
// undefined

// Optional function call
const lesson9UserActions = {};

lesson9UserActions.greet?.();
// No error if greet is missing.


// ============================================================
// LESSON 10 - NULLISH COALESCING (??)
// ============================================================

// ?? returns the right-hand value only when the left
// value is null or undefined.

const lesson10UserName = null;

console.log(lesson10UserName ?? "Guest");
// Guest

// Difference between || and ??

const lesson10Quantity = 0;

console.log(lesson10Quantity || 1); // 1
console.log(lesson10Quantity ?? 1); // 0

// More examples
console.log(null ?? "Default");      // Default
console.log(undefined ?? "Default"); // Default
console.log(false ?? true);          // false
console.log("" ?? "Hello");          // ""

// Remember:
// || checks all falsy values.
// ?? checks only null and undefined.


// ============================================================
// LESSON 11 - FOR...OF AND FOR...IN
// ============================================================

// for...of iterates over values.

const lesson11Colors = ["Red", "Green", "Blue"];

for (const color of lesson11Colors) {
  console.log(color);
}

// Output:
// Red
// Green
// Blue

// for...in iterates over enumerable property keys.

const lesson11EmployeeInfo = {
  employeeName: "Krish",
  employeeAge: 25,
  employeeCourse: "MERN"
};

for (const key in lesson11EmployeeInfo) {
  console.log(key, lesson11EmployeeInfo[key]);
}

// Output:
// employeeName Krish
// employeeAge 25
// employeeCourse MERN

// for...of with strings
const lesson11Language = "JS";

for (const letter of lesson11Language) {
  console.log(letter);
}

// Output:
// J
// S


// ============================================================
// LESSON 12 - PRACTICAL ES6+ EXAMPLE
// Project: Student Management System
// ============================================================

const lesson12Students = [
  { name: "Krish", age: 25, marks: 85 },
  { name: "Rahul", age: 24, marks: 90 }
];

// Arrow function + map()
const lesson12GetStudentNames = () => {
  return lesson12Students.map(student => student.name);
};

console.log(lesson12GetStudentNames());
// ["Krish", "Rahul"]

// Template literals + Default Parameters
const lesson12WelcomeMessage = (userName = "Guest") => {
  return `Welcome ${userName} to our Student System`;
};

console.log(lesson12WelcomeMessage("Krish"));
// Welcome Krish to our Student System

// Destructuring
const {
  name: lesson12ExtractedStudentName,
  age: lesson12ExtractedStudentAge
} = lesson12Students[0];

console.log(
  lesson12ExtractedStudentName,
  lesson12ExtractedStudentAge
);
// Krish 25

// Spread operator
const lesson12NewStudent = {
  ...lesson12Students[0],
  city: "Kolkata"
};

console.log(lesson12NewStudent);

// Rest parameters
const lesson12CalculateMarks = (...marks) => {
  return marks.reduce((total, mark) => total + mark, 0);
};

console.log(lesson12CalculateMarks(85, 90, 95));
// 270

// Optional chaining
console.log(lesson12Students[0].address?.city);
// undefined

// Nullish coalescing
const lesson12StudentPhone =
  lesson12Students[0].phone ?? "Not Available";

console.log(lesson12StudentPhone);
// Not Available

// for...of
for (const student of lesson12Students) {
  console.log(`${student.name}: ${student.marks}`);
}


// ============================================================
// DAY 15 - INTERVIEW REVISION QUIZ
// ============================================================

// Q1. Which keyword is block-scoped?
// A. var
// B. let
// C. Both var and let
// D. None

// Q2. Which statement about arrow functions is correct?
// A. They always have their own this.
// B. They cannot return values.
// C. They do not have their own this.
// D. They must use the function keyword.

// Q3. Which syntax is used for template literals?
// A. Single quotes
// B. Double quotes
// C. Backticks
// D. Parentheses

// Q4. Which syntax is used for object destructuring?
// A. const [studentName] = student;
// B. const { studentName } = student;
// C. const (studentName) = student;
// D. const studentName = { student };

// Q5. What does the spread operator do?
// A. Deletes values.
// B. Expands elements or properties.
// C. Creates a loop.
// D. Converts an object into a string.

// Q6. What does a Rest Parameter do?
// A. Expands an array.
// B. Collects arguments into an array.
// C. Creates an object.
// D. Creates a Promise.

// Q7. When is a default parameter used?
// A. When argument is null.
// B. When argument is undefined or omitted.
// C. When argument is zero.
// D. When argument is an empty string.

// Q8. Which operator checks only null and undefined?
// A. ||
// B. &&
// C. ??
// D. ==

// Q9. What does for...of return when iterating over an array?
// A. Indexes
// B. Values
// C. Object keys
// D. Array length

// Q10. What does optional chaining (?.) help us do?
// A. Delete properties.
// B. Safely access possibly missing nested properties.
// C. Create arrays.
// D. Convert strings.


// ============================================================
// ANSWER KEY WITH EXPLANATIONS
// ============================================================

// Q1: B
// let is block-scoped. var is function-scoped.

// Q2: C
// Arrow functions inherit this from their surrounding scope.

// Q3: C
// Template literals use backticks.

// Q4: B
// Curly braces are used for object destructuring.

// Q5: B
// Spread expands iterable values or object properties.

// Q6: B
// Rest collects multiple arguments into an array.

// Q7: B
// Default values are used for undefined or omitted arguments.

// Q8: C
// Nullish coalescing checks null and undefined only.

// Q9: B
// for...of iterates over array values.

// Q10: B
// Optional chaining safely accesses properties when an
// intermediate value is null or undefined.


// ============================================================
// END OF DAY 15
// ============================================================
