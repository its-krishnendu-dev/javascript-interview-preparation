
// ============================================================
// DAY 12 - JAVASCRIPT INTERVIEW PREPARATION
// Topic: Asynchronous JavaScript, Promises and Async/Await
// ============================================================


// ============================================================
// LESSON 1 - SYNCHRONOUS VS ASYNCHRONOUS JAVASCRIPT
// ============================================================

// Synchronous JavaScript executes code line by line.
// Each statement waits for the previous statement to finish.

// Asynchronous JavaScript allows certain operations to
// complete later without blocking the remaining code.

console.log("\n--- LESSON 1: SYNCHRONOUS VS ASYNCHRONOUS ---");

console.log("First");

setTimeout(function () {
  console.log("Second");
}, 2000);

console.log("Third");

// Output:
// First
// Third
// Second

// Explanation:
// setTimeout() schedules a callback for later.
// JavaScript continues executing the remaining synchronous code.


// ============================================================
// LESSON 2 - CALL STACK
// ============================================================

// The Call Stack keeps track of function execution.
// JavaScript uses LIFO (Last In, First Out).

function first() {
  console.log("One");
  second();
  console.log("Four");
}

function second() {
  console.log("Two");
  third();
}

function third() {
  console.log("Three");
}

console.log("\n--- LESSON 2: CALL STACK ---");

first();

// Output:
// One
// Two
// Three
// Four

// Explanation:
// first() calls second().
// second() calls third().
// third() finishes first.
// Then second() finishes.
// Finally first() finishes.


// ============================================================
// LESSON 3 - WEB APIs
// ============================================================

// Web APIs are browser-provided features that handle
// operations outside the JavaScript Call Stack.

// Examples:
// setTimeout()
// setInterval()
// fetch()
// DOM APIs

console.log("\n--- LESSON 3: WEB APIs ---");

console.log("Start");

setTimeout(function () {
  console.log("Timer completed");
}, 2000);

console.log("End");

// Output:
// Start
// End
// Timer completed

// Explanation:
// The browser handles the timer.
// When the timer expires, its callback becomes eligible
// to run as a task when the Call Stack is available.

// Note:
// setTimeout() is also available in Node.js through its
// runtime APIs, not only in browsers.


// ============================================================
// LESSON 4 - CALLBACK FUNCTIONS
// ============================================================

// A callback is a function passed as an argument
// to another function.

// The receiving function can execute the callback.

function greet(name, callback) {
  console.log("Hello " + name);

  callback();
}

function sayGoodbye() {
  console.log("Goodbye!");
}

console.log("\n--- LESSON 4: CALLBACK FUNCTIONS ---");

greet("Krish", sayGoodbye);

// Output:
// Hello Krish
// Goodbye!


// ============================================================
// LESSON 5 - CALLBACK HELL
// ============================================================

// Callback Hell happens when callbacks are nested deeply.
// It makes code difficult to read, debug and maintain.

function stepOne(callback) {
  setTimeout(function () {
    console.log("Step 1 completed");
    callback();
  }, 1000);
}

function stepTwo(callback) {
  setTimeout(function () {
    console.log("Step 2 completed");
    callback();
  }, 1000);
}

function stepThree(callback) {
  setTimeout(function () {
    console.log("Step 3 completed");
    callback();
  }, 1000);
}

console.log("\n--- LESSON 5: CALLBACK HELL ---");

stepOne(function () {
  stepTwo(function () {
    stepThree(function () {
      console.log("All steps completed");
    });
  });
});

// Output:
// Step 1 completed
// Step 2 completed
// Step 3 completed
// All steps completed

// Explanation:
// Each callback waits for the previous callback.
// Deep nesting creates callback hell.

// Promises and async/await help improve readability.


// ============================================================
// LESSON 6 - PROMISES
// ============================================================

// A Promise represents the eventual result of an
// asynchronous operation.

// Three Promise states:
// 1. Pending
// 2. Fulfilled
// 3. Rejected

// resolve() = Successful operation.
// reject() = Failed operation.

const myPromise = new Promise(function (resolve, reject) {

  const paymentSuccess = true;

  if (paymentSuccess) {
    resolve("Payment Successful");
  } else {
    reject(new Error("Payment Failed"));
  }

});

console.log("\n--- LESSON 6: PROMISES ---");

myPromise
  .then(function (result) {
    console.log(result);
  })
  .catch(function (error) {
    console.log(error.message);
  })
  .finally(function () {
    console.log("Payment process completed");
  });

// Output:
// Payment Successful
// Payment process completed


// ============================================================
// LESSON 7 - PROMISE CHAINING
// ============================================================

// Promise chaining means connecting multiple .then() methods.
// The returned value from one .then() goes to the next .then().

function getNumber() {
  return new Promise(function (resolve) {
    resolve(10);
  });
}

console.log("\n--- LESSON 7: PROMISE CHAINING ---");

getNumber()
  .then(function (number) {
    console.log("First:", number);

    return number * 2;
  })
  .then(function (result) {
    console.log("Second:", result);

    return result + 10;
  })
  .then(function (finalResult) {
    console.log("Final:", finalResult);
  })
  .catch(function (error) {
    console.log(error.message);
  });

// Output:
// First: 10
// Second: 20
// Final: 30

// Important:
// Each .then() returns a new Promise.
// Returning a value passes it to the next .then().


// ============================================================
// LESSON 8 - ASYNC AND AWAIT
// ============================================================

// async makes a function always return a Promise.
// await waits for a Promise to settle inside an async function.

// await pauses the current async function,
// NOT the entire JavaScript program.

function getData() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve("Data received");
    }, 2000);
  });
}

async function showData() {

  console.log("Loading...");

  const result = await getData();

  console.log(result);
}

console.log("\n--- LESSON 8: ASYNC AND AWAIT ---");

showData();

// Output:
// Loading...
// Data received


// ============================================================
// LESSON 9 - EVENT LOOP
// ============================================================

// The Event Loop coordinates execution between:
// 1. Call Stack
// 2. Task queues
// 3. Microtask queue

// It allows asynchronous callbacks to execute
// when the Call Stack is available.

console.log("\n--- LESSON 9: EVENT LOOP ---");

console.log("Start");

setTimeout(function () {
  console.log("Timer");
}, 0);

Promise.resolve().then(function () {
  console.log("Promise");
});

console.log("End");

// Output:
// Start
// End
// Promise
// Timer

// Explanation:
// Synchronous code executes first.
// Promise callback executes as a microtask.
// Timer callback executes as a task.


// ============================================================
// LESSON 10 - MICROTASKS VS MACROTASKS
// ============================================================

// Microtasks:
// Promise.then()
// Promise.catch()
// Promise.finally()
// queueMicrotask()

// Tasks (often called macrotasks):
// setTimeout()
// setInterval()
// Other scheduled tasks

// After synchronous execution, microtasks are processed
// before the next task is selected.

console.log("\n--- LESSON 10: MICROTASKS VS MACROTASKS ---");

console.log("A");

setTimeout(function () {
  console.log("B");
}, 0);

Promise.resolve().then(function () {
  console.log("C");
});

console.log("D");

// Output:
// A
// D
// C
// B


// ============================================================
// LESSON 11 - PRACTICAL PAYMENT PROMISE CHALLENGE
// ============================================================

// Create a Promise to check payment status.

// If payment is true:
// resolve("Payment Successful")

// If payment is false:
// reject(new Error("Payment Failed"))

// Use setTimeout() to simulate a 2-second payment delay.

function checkPayment(payment) {

  return new Promise(function (resolve, reject) {

    setTimeout(function () {

      if (payment === true) {

        resolve("Payment Successful");

      } else {

        reject(new Error("Payment Failed"));

      }

    }, 2000);

  });

}


// async function to process payment

async function processPayment() {

  try {

    console.log("Processing payment...");

    const result = await checkPayment(true);

    console.log(result);

  } catch (error) {

    console.log("Error Caught:", error.message);

  } finally {

    console.log("Payment process finished");

  }

}

console.log("\n--- LESSON 11: PAYMENT CHALLENGE ---");

processPayment();

// Successful output:
// Processing payment...
// Payment Successful
// Payment process finished

// To test failure:
// Change checkPayment(true) to checkPayment(false).

// Failed output:
// Processing payment...
// Error Caught: Payment Failed
// Payment process finished


// ============================================================
// EXTRA LESSON 12 - THROW KEYWORD
// ============================================================

// throw is used to throw an error manually.

// new Error() creates an Error object.

function divide(a, b) {

  if (b === 0) {

    throw new Error("Cannot divide by zero");

  }

  return a / b;

}

console.log("\n--- EXTRA LESSON 12: THROW ---");

try {

  console.log(divide(10, 0));

} catch (error) {

  console.log(error.message);

}

// Output:
// Cannot divide by zero


// ============================================================
// EXTRA LESSON 13 - TRY, CATCH AND FINALLY
// ============================================================

// try:
// Executes code that may throw an error.

// catch:
// Handles the error when one is thrown.

// finally:
// Executes whether an error occurs or not.

console.log("\n--- EXTRA LESSON 13: TRY CATCH FINALLY ---");

try {

  console.log("A");

  throw new Error("Something went wrong");

  console.log("B");

} catch (error) {

  console.log("C");

} finally {

  console.log("D");

}

// Output:
// A
// C
// D


// ============================================================
// EXTRA LESSON 14 - THROW ERROR VS NEW ERROR
// ============================================================

// throw error:
// Re-throws the same error.

// throw new Error():
// Creates and throws a new Error object.

// error.message:
// Accesses the message of an Error object.

console.log("\n--- EXTRA LESSON 14: THROW ERROR ---");

function validateAge(age) {

  if (age < 18) {

    throw new Error("You must be 18 or older");

  }

  return "Access Granted";

}

async function checkAccess() {

  try {

    console.log(validateAge(15));

  } catch (error) {

    console.log("Inner Catch:", error.message);

    // Re-throw the original error.
    throw error;

  }

}

checkAccess().catch(function (error) {

  console.log("Outer Catch:", error.message);

});

// Output:
// Inner Catch: You must be 18 or older
// Outer Catch: You must be 18 or older


// ============================================================
// EXTRA LESSON 15 - ERROR OBJECT VS STRING REJECTION
// ============================================================

// Rejecting with a string does not create an Error object.

const stringPromise = new Promise(function (resolve, reject) {

  reject("Payment Failed");

});

console.log("\n--- EXTRA LESSON 15: ERROR OBJECT VS STRING ---");

stringPromise.catch(function (error) {

  console.log(error);
  // Payment Failed

  console.log(error.message);
  // undefined

});


// Correct approach: Reject with an Error object.

const errorPromise = new Promise(function (resolve, reject) {

  reject(new Error("Payment Failed"));

});

errorPromise.catch(function (error) {

  console.log(error.message);
  // Payment Failed

});


// ============================================================
// DAY 12 - 10 JAVASCRIPT INTERVIEW QUIZ QUESTIONS
// ============================================================

// Q1. What does an async function always return?
// A. String
// B. Promise
// C. Array
// D. Undefined


// Q2. What does await do inside an async function?
// A. Stops the entire JavaScript program
// B. Pauses the async function until the Promise settles
// C. Deletes the Promise
// D. Immediately rejects the Promise


// Q3. Which are valid Promise methods? (Multi-select)
// A. then()
// B. catch()
// C. finally()
// D. push()


// Q4. A rejected Promise can change back to pending.
// True or False?


// Q5. What is the output?

// console.log("Start");
//
// Promise.resolve().then(function () {
//   console.log("Promise");
// });
//
// console.log("End");

// A. Start, Promise, End
// B. Promise, Start, End
// C. Start, End, Promise
// D. End, Start, Promise


// Q6. Which schedule microtasks? (Multi-select)
// A. Promise.then()
// B. queueMicrotask()
// C. setTimeout()
// D. Promise.catch()


// Q7. What is the purpose of finally()?
// A. Runs only when rejected
// B. Runs only when fulfilled
// C. Runs after fulfillment or rejection
// D. Creates a Promise rejection


// Q8. throw error inside catch re-throws the same error.
// True or False?


// Q9. What will this print?

// async function getData() {
//   return 100;
// }
//
// getData().then(function (result) {
//   console.log(result);
// });

// A. undefined
// B. 100
// C. ReferenceError
// D. Promise object


// Q10. Which statements are correct? (Multi-select)
// A. throw new Error("Failed") creates an Error object.
// B. error.message accesses the Error message.
// C. finally runs only when an error occurs.
// D. throw error can re-throw an existing error.


// ============================================================
// DAY 12 - ANSWERS AND EXPLANATIONS
// ============================================================

// Q1: B
// An async function always returns a Promise.

// Q2: B
// await pauses the async function, not the entire program.

// Q3: A, B, C
// then(), catch() and finally() are Promise methods.

// Q4: False
// Once a Promise is settled, its state cannot change.

// Q5: C
// Synchronous code runs first.
// Promise callbacks run afterward as microtasks.

// Q6: A, B, D
// Promise callbacks and queueMicrotask() schedule microtasks.
// setTimeout() schedules a task.

// Q7: C
// finally() runs after either fulfillment or rejection.

// Q8: True
// throw error re-throws the original error.

// Q9: B
// async wraps the returned value in a fulfilled Promise.
// then() receives the value 100.

// Q10: A, B, D
// A creates an Error object.
// B reads its message.
// D re-throws the existing error.
// C is false because finally runs whether an error occurs or not.


// ============================================================
// END OF DAY 12
// ============================================================
