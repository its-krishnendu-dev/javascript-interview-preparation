
// ==========================================
// DAY 09 - JAVASCRIPT INTERVIEW PREPARATION
// TOPIC: LEXICAL SCOPE AND CLOSURES
// ==========================================


// ==========================================
// LESSON 1 - LEXICAL SCOPE
// ==========================================

let name = "Krish";

function welcome() {
  console.log(name);
}

welcome(); // Krish


// ==========================================
// LESSON 2 - INNER AND OUTER FUNCTIONS
// ==========================================

function outer() {
  let message = "Hello";

  function inner() {
    console.log(message);
  }

  inner();
}

outer(); // Hello


// ==========================================
// LESSON 3 - UNDERSTANDING CLOSURES
// ==========================================

function outerFunction() {
  let message = "Hello Krish";

  function innerFunction() {
    console.log(message);
  }

  return innerFunction;
}

const returnedFunction = outerFunction();

returnedFunction(); // Hello Krish


// ==========================================
// LESSON 4 - VARIABLES REMEMBERED BY CLOSURES
// ==========================================

function counter() {
  let count = 0;

  function increase() {
    count++;
    console.log(count);
  }

  return increase;
}

const countResult = counter();

countResult(); // 1
countResult(); // 2
countResult(); // 3


// ==========================================
// LESSON 5 - PRACTICAL CLOSURE EXAMPLE
// PRIVATE VARIABLES
// ==========================================

function bankAccount() {
  let balance = 1000;

  function checkBalance() {
    console.log(balance);
  }

  function deposit(amount) {
    balance = balance + amount;
    console.log("Deposited:", amount);
  }

  return {
    checkBalance,
    deposit
  };
}

const account = bankAccount();

account.checkBalance(); // 1000
account.deposit(500);
account.checkBalance(); // 1500

console.log(account.balance); // undefined


// ==========================================
// LESSON 6 - INDEPENDENT CLOSURES
// ==========================================

function createCounter() {
  let count = 0;

  return function() {
    count++;
    console.log(count);
  };
}

const first = createCounter();

first(); // 1
first(); // 2
first(); // 3

const second = createCounter();

second(); // 1


// ==========================================
// LESSON 7 - PRACTICAL CODING CHALLENGE
// ==========================================

function createNewCounter() {
  let count = 0;

  function increase() {
    count++;
    console.log(count);
  }

  return increase;
}

const returnedCounter = createNewCounter();

returnedCounter(); // 1
returnedCounter(); // 2
returnedCounter(); // 3


// ==========================================
// DAY 09 - INTERVIEW REVISION QUIZ
// 10 QUESTIONS WITH ANSWERS
// ==========================================


// Q1. What is lexical scope?
// Answer: A
// A function can access variables based on where it is defined.


// Q2. What is the output?

// let x = 10;
// function outer() {
//   let y = 20;
//   function inner() {
//     console.log(x + y);
//   }
//   inner();
// }
// outer();

// Answer: C
// Output: 30


// Q3. What is a closure?
// Answer: B
// An inner function remembering variables from its outer scope.


// Q4. What is the output?

// function outer() {
//   let count = 5;
//   return function() {
//     console.log(count);
//   };
// }
// const result = outer();
// result();

// Answer: C
// Output: 5


// Q5. What is the output?

// function counter() {
//   let count = 0;
//   return function() {
//     count++;
//     console.log(count);
//   };
// }
// const result = counter();
// result();
// result();

// Answer: C
// Output: 1, 2


// Q6. What is printed?

// function create() {
//   let name = "Krish";
//   return function() {
//     console.log(name);
//   };
// }
// const fn = create();
// fn();

// Answer: B
// Output: Krish


// Q7. What is the output?

// function counter() {
//   let count = 0;
//   return function() {
//     count++;
//     console.log(count);
//   };
// }
// const first = counter();
// const second = counter();
// first();
// second();

// Answer: B
// Output: 1, 1
// Each closure has its own count variable.


// Q8. Can an inner function access a variable
// declared in its outer function?
// Answer: C
// Yes, through lexical scope.


// Q9. What is the output?

// function account() {
//   let balance = 500;
//   return {
//     show: function() {
//       console.log(balance);
//     }
//   };
// }
// const myAccount = account();
// myAccount.show();
// console.log(myAccount.balance);

// Answer: C
// Output:
// 500
// undefined


// Q10. What is one practical use of closures?
// Answer: A
// Creating private variables and preserving state.


// ==========================================
// DAY 09 - FINAL RESULT
// ==========================================

// Lessons covered: 7/7
// Quiz score: 9/10
// Percentage: 90%
//
// Topics:
// 1. Lexical Scope
// 2. Inner and Outer Functions
// 3. Closures
// 4. Preserving Variables
// 5. Private Variables
// 6. Independent Closures
// 7. Practical Counter Challenge
//
// ==========================================
