
// ==========================================
// DAY 10 - JAVASCRIPT INTERVIEW PREPARATION
// TOPIC: THIS KEYWORD AND EXECUTION CONTEXT
// ==========================================


// ==========================================
// LESSON 1 - WHAT IS THIS?
// ==========================================

const student = {
  name: "Krish",

  welcome: function () {
    console.log(this.name);
  }
};

student.welcome();

// Output: Krish
// this refers to the object calling the method.


// ==========================================
// LESSON 2 - THIS IN GLOBAL CONTEXT
// ==========================================

// In a browser's global scope, this refers to window.

console.log(this);

// Browser classic script output: Window
// Note: Node.js CommonJS top-level this behaves differently.


// ==========================================
// LESSON 3 - THIS INSIDE OBJECT METHODS
// ==========================================

const user = {
  name: "Rahul",

  getName: function () {
    return this.name;
  }
};

console.log(user.getName());

// Output: Rahul
// this refers to the user object.


// ==========================================
// LESSON 4 - THIS INSIDE REGULAR FUNCTIONS
// ==========================================

"use strict";

function display() {
  console.log(this);
}

display();

// Output: undefined
// In strict mode, this inside a standalone
// regular function is undefined.

// In non-strict browser code, it generally
// refers to window when called independently.


// ==========================================
// LESSON 5 - THIS INSIDE ARROW FUNCTIONS
// ==========================================

const arrowStudent = {
  name: "Krish",

  welcome: function () {

    const showName = () => {
      console.log(this.name);
    };

    showName();
  }
};

arrowStudent.welcome();

// Output: Krish
// Arrow functions inherit this from their
// surrounding lexical scope.

// Important: An arrow function used directly
// as an object method does not get this from
// the object.


// ==========================================
// LESSON 6 - CALL(), APPLY(), AND BIND()
// ==========================================

const employee = {
  name: "Krish"
};

function showName() {
  console.log(this.name);
}

// call(): Executes immediately.
showName.call(employee);

// Output: Krish


// apply(): Executes immediately and accepts
// arguments as an array.

function addNumbers(a, b) {
  console.log(this.name, a + b);
}

addNumbers.apply(employee, [10, 20]);

// Output: Krish 30


// bind(): Returns a new function.
// It does not execute immediately.

const boundFunction = showName.bind(employee);

boundFunction();

// Output: Krish


// ==========================================
// LESSON 7 - PRACTICAL CODING CHALLENGE
// ==========================================

const employeeDetails = {
  name: "Krish",
  salary: 30000,

  showDetails: function () {

    const userDetails = () => {
      console.log(this.name);
      console.log(this.salary);
    };

    userDetails();
  }
};

employeeDetails.showDetails();

// Output:
// Krish
// 30000

// Arrow function inherits this from the
// regular showDetails() method.


// ==========================================
// DAY 10 - REVISION QUIZ
// TOTAL QUESTIONS: 10
// ==========================================


// Q1. What does this refer to inside a regular
// object method called using student.welcome()?
//
// A. window
// B. student
// C. undefined
// D. null
//
// Correct Answer: B
// Explanation: The calling object is student.


// Q2. In a browser's global scope, what does
// this usually refer to?
//
// A. document
// B. window
// C. undefined
// D. null
//
// Correct Answer: B
// Explanation: Browser global this refers to window.


// Q3. What is the output?
//
// const user = {
//   name: "Rahul",
//   show: function() {
//     console.log(this.name);
//   }
// };
// user.show();
//
// A. undefined
// B. Rahul
// C. user
// D. ReferenceError
//
// Correct Answer: B
// Explanation: this refers to the user object.


// Q4. What is the value of this inside a
// standalone regular function in strict mode?
//
// A. window
// B. null
// C. undefined
// D. document
//
// Correct Answer: C
// Explanation: Strict mode does not substitute
// the global object for this in a standalone call.


// Q5. Do arrow functions have their own this?
//
// A. Yes, always
// B. No, they inherit it from surrounding scope
// C. They always use window
// D. They always use undefined
//
// Correct Answer: B
// Explanation: Arrow functions use lexical this.


// Q6. What is the output?
//
// const user = {
//   name: "Krish",
//   show: function() {
//     const display = () => console.log(this.name);
//     display();
//   }
// };
// user.show();
//
// A. undefined
// B. Krish
// C. window
// D. ReferenceError
//
// Correct Answer: B
// Explanation: The arrow function inherits this
// from the show() method.


// Q7. Which method calls a function immediately
// and accepts arguments separately?
//
// A. bind()
// B. apply()
// C. call()
// D. map()
//
// Correct Answer: C
// Explanation: call() executes immediately and
// accepts arguments separately.


// Q8. Which method accepts function arguments
// as an array?
//
// A. call()
// B. apply()
// C. bind()
// D. filter()
//
// Correct Answer: B
// Explanation: apply() accepts arguments as an array.


// Q9. What does bind() return?
//
// A. The function's output
// B. A new function with a fixed this value
// C. An array
// D. undefined
//
// Correct Answer: B
// Explanation: bind() creates a new function with
// a fixed this value.


// Q10. What is the output?
//
// const user = { name: "Amit" };
//
// function show() {
//   console.log(this.name);
// }
//
// const newFunc = show.bind(user);
// newFunc();
//
// A. undefined
// B. Amit
// C. user
// D. TypeError
//
// Correct Answer: B
// Explanation: bind() fixes this to the user object.


// ==========================================
// DAY 10 - FINAL RESULT
// ==========================================

// Lessons completed: 7/7
// Lesson questions: 6/6
// Practical coding challenge: 10/10
// Revision quiz: 10/10
// Quiz percentage: 100%
//
// STATUS: DAY 10 COMPLETED
// ==========================================
