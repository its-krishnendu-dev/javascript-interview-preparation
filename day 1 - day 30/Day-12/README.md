
# Day 12 – Asynchronous JavaScript, Promises & Async/Await

## Overview

Today I learned how JavaScript handles synchronous and asynchronous operations. I studied the Call Stack, Web APIs, callbacks, callback hell, Promises, Promise chaining, async/await, the Event Loop, microtasks, and tasks.

I also practiced error handling using `throw`, `try`, `catch`, and `finally`, and built a practical payment-processing example using Promises and async/await.

## Topics Covered

1. Synchronous vs Asynchronous JavaScript
2. Call Stack
3. Web APIs
4. Callback Functions
5. Callback Hell
6. Promises and Promise States
7. Promise Chaining
8. Async and Await
9. Event Loop
10. Microtasks vs Tasks (Macrotasks)
11. Practical Payment Promise
12. `throw` Keyword
13. `try`, `catch`, and `finally`
14. Re-throwing Errors
15. Error Object vs String Rejection

## Lessons and Coding Practice

### Lesson 1 – Synchronous vs Asynchronous JavaScript

```javascript
console.log("First");

setTimeout(() => {
  console.log("Second");
}, 2000);

console.log("Third");
```

**Output:**
```text
First
Third
Second
```

**Explanation:** Synchronous statements execute in order. `setTimeout()` schedules a callback to run later, allowing the remaining synchronous code to continue.

**Real-world use case:** Waiting for a timer or an API response without blocking other JavaScript execution.

### Lesson 2 – Call Stack

```javascript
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

first();
```

**Output:**
```text
One
Two
Three
Four
```

**Explanation:** The Call Stack tracks function execution. It follows LIFO (Last In, First Out): the most recently called function finishes first.

**Real-world use case:** Understanding nested function calls and debugging execution order.

### Lesson 3 – Web APIs

Examples of browser-provided Web APIs include:

- `setTimeout()`
- `setInterval()`
- `fetch()`
- DOM APIs

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer completed");
}, 2000);

console.log("End");
```

**Output:**
```text
Start
End
Timer completed
```

**Explanation:** Runtime APIs handle operations such as timers. Their callbacks become eligible to run when scheduled and when JavaScript can process them.

**Note:** `setTimeout()` is also available in Node.js through Node's runtime APIs.

### Lesson 4 – Callback Functions

```javascript
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

function sayGoodbye() {
  console.log("Goodbye!");
}

greet("Krish", sayGoodbye);
```

**Output:**
```text
Hello Krish
Goodbye!
```

**Explanation:** A callback is a function passed as an argument to another function.

**Real-world use case:** Handling button clicks or running code after an operation completes.

### Lesson 5 – Callback Hell

```javascript
function stepOne(callback) {
  setTimeout(() => {
    console.log("Step 1 completed");
    callback();
  }, 1000);
}

function stepTwo(callback) {
  setTimeout(() => {
    console.log("Step 2 completed");
    callback();
  }, 1000);
}

function stepThree(callback) {
  setTimeout(() => {
    console.log("Step 3 completed");
    callback();
  }, 1000);
}

stepOne(() => {
  stepTwo(() => {
    stepThree(() => {
      console.log("All steps completed");
    });
  });
});
```

**Output:**
```text
Step 1 completed
Step 2 completed
Step 3 completed
All steps completed
```

**Explanation:** Callback Hell occurs when callbacks are nested deeply. It makes code difficult to read, debug, and maintain.

**Real-world use case:** Understanding why complex sequences of asynchronous operations are often written with Promises or async/await.

### Lesson 6 – Promises

A Promise represents the eventual result of an asynchronous operation.

**Three Promise states:**

1. Pending
2. Fulfilled
3. Rejected

```javascript
const myPromise = new Promise((resolve, reject) => {
  const paymentSuccess = true;

  if (paymentSuccess) {
    resolve("Payment Successful");
  } else {
    reject(new Error("Payment Failed"));
  }
});

myPromise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error.message);
  })
  .finally(() => {
    console.log("Payment process completed");
  });
```

**Successful output:**
```text
Payment Successful
Payment process completed
```

**Explanation:**
- `resolve()` fulfills the Promise.
- `reject()` rejects the Promise.
- `.then()` handles fulfillment.
- `.catch()` handles rejection.
- `.finally()` runs after either outcome.

**Real-world use case:** Handling API requests, payments, and data loading.

### Lesson 7 – Promise Chaining

```javascript
function getNumber() {
  return new Promise((resolve) => {
    resolve(10);
  });
}

getNumber()
  .then((number) => {
    console.log("First:", number);
    return number * 2;
  })
  .then((result) => {
    console.log("Second:", result);
    return result + 10;
  })
  .then((finalResult) => {
    console.log("Final:", finalResult);
  })
  .catch((error) => {
    console.log(error.message);
  });
```

**Output:**
```text
First: 10
Second: 20
Final: 30
```

**Explanation:** Each `.then()` returns a new Promise. Returning a value from one `.then()` makes that value available to the next `.then()`.

**Real-world use case:** Performing sequential operations such as fetching user details and then fetching that user's orders.

### Lesson 8 – Async and Await

```javascript
function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data received");
    }, 2000);
  });
}

async function showData() {
  console.log("Loading...");

  const result = await getData();

  console.log(result);
}

showData();
```

**Output:**
```text
Loading...
Data received
```

**Explanation:**
- `async` makes a function return a Promise.
- `await` pauses the current async function until the awaited Promise settles.
- It does not stop the entire JavaScript program.

**Real-world use case:** Fetching API data and displaying the result after it arrives.

### Lesson 9 – Event Loop

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

**Output:**
```text
Start
End
Promise
Timer
```

**Explanation:** Synchronous code runs first. Promise callbacks run as microtasks. Timer callbacks run as tasks when the Call Stack is available and microtasks have been processed.

**Real-world use case:** Understanding why Promise callbacks often execute before timer callbacks.

### Lesson 10 – Microtasks vs Tasks (Macrotasks)

**Microtask examples:**
- `Promise.then()`
- `Promise.catch()`
- `Promise.finally()`
- `queueMicrotask()`

**Task examples:**
- `setTimeout()`
- `setInterval()`

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");
```

**Output:**
```text
A
D
C
B
```

**Explanation:** After synchronous code finishes, the microtask queue is processed before the next task is selected.

### Lesson 11 – Practical Payment Promise Challenge

```javascript
function checkPayment(payment) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (payment === true) {
        resolve("Payment Successful");
      } else {
        reject(new Error("Payment Failed"));
      }
    }, 2000);
  });
}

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

processPayment();
```

**Successful output:**
```text
Processing payment...
Payment Successful
Payment process finished
```

**Failure output when calling `checkPayment(false)`:**
```text
Processing payment...
Error Caught: Payment Failed
Payment process finished
```

**Explanation:** The Promise simulates a payment check with a two-second delay. The async function handles success, failure, and final cleanup.

**Real-world use case:** Processing an online payment and displaying the appropriate status to the user.

### Extra Lesson 12 – throw Keyword

```javascript
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }

  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (error) {
  console.log(error.message);
}
```

**Output:**
```text
Cannot divide by zero
```

**Explanation:** `throw` manually throws an error. `new Error()` creates an Error object.

### Extra Lesson 13 – try, catch, and finally

```javascript
try {
  console.log("A");

  throw new Error("Something went wrong");

  console.log("B");
} catch (error) {
  console.log("C");
} finally {
  console.log("D");
}
```

**Output:**
```text
A
C
D
```

**Explanation:**
- `try` contains code that may throw an error.
- `catch` handles the thrown error.
- `finally` runs whether an error occurs or not.

### Extra Lesson 14 – Re-throwing Errors

```javascript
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
    throw error;
  }
}

checkAccess().catch((error) => {
  console.log("Outer Catch:", error.message);
});
```

**Output:**
```text
Inner Catch: You must be 18 or older
Outer Catch: You must be 18 or older
```

**Explanation:** `throw error` re-throws the same error object so another error handler can handle it.

### Extra Lesson 15 – Error Object vs String Rejection

```javascript
const stringPromise = new Promise((resolve, reject) => {
  reject("Payment Failed");
});

stringPromise.catch((error) => {
  console.log(error);
  console.log(error.message);
});
```

**Output:**
```text
Payment Failed
undefined
```

Rejecting with a string does not create an Error object.

**Better approach:**

```javascript
const errorPromise = new Promise((resolve, reject) => {
  reject(new Error("Payment Failed"));
});

errorPromise.catch((error) => {
  console.log(error.message);
});
```

**Output:**
```text
Payment Failed
```

**Explanation:** Rejecting with an Error object provides useful information such as `message` and `stack`.

## Important Methods and Keywords

| Method / Keyword | Purpose |
|---|---|
| `setTimeout()` | Schedules a callback after a delay |
| `resolve()` | Fulfills a Promise |
| `reject()` | Rejects a Promise |
| `.then()` | Handles fulfillment |
| `.catch()` | Handles rejection |
| `.finally()` | Runs after settlement |
| `async` | Declares an async function |
| `await` | Waits for a Promise inside an async function |
| `throw` | Throws an error |
| `try` | Wraps code that may throw |
| `catch` | Handles an error |
| `finally` | Runs after try/catch |

## Important Interview Concepts

### What are the three Promise states?

- Pending
- Fulfilled
- Rejected

A settled Promise cannot return to pending or change to the opposite settled state.

### Does await stop the whole program?

No. It pauses the current async function while other JavaScript work can continue.

### What is the difference between call stack and event loop?

- Call Stack tracks currently executing functions.
- Event Loop coordinates when queued asynchronous callbacks can run.

### What is the difference between microtasks and tasks?

Microtasks, such as Promise callbacks, are processed before the next task, such as a timer callback, after the current synchronous work finishes.

### Why use async/await?

It makes Promise-based asynchronous code easier to read and allows error handling with `try/catch`.

## Technologies Used

- JavaScript
- Promises
- Async/Await
- Call Stack
- Event Loop
- setTimeout()
- Error handling

## Key Learning Outcomes

- Understood synchronous and asynchronous execution.
- Learned how the Call Stack works.
- Understood callbacks and Callback Hell.
- Learned Promise states and Promise methods.
- Practiced Promise chaining.
- Understood async/await.
- Learned Event Loop execution order.
- Understood microtasks and tasks.
- Practiced handling errors and re-throwing errors.
- Built a practical payment-processing example.

## Day 12 Interview Quiz

1. What does an async function always return?
   - A. String
   - B. Promise
   - C. Array
   - D. Undefined

2. What does await do inside an async function?
   - A. Stops the entire JavaScript program
   - B. Pauses the async function until the Promise settles
   - C. Deletes the Promise
   - D. Immediately rejects the Promise

3. Which are valid Promise methods? (Multi-select)
   - A. then()
   - B. catch()
   - C. finally()
   - D. push()

4. A rejected Promise can change back to pending. True or False?

5. What is the output?
   ```javascript
   console.log("Start");

   Promise.resolve().then(() => {
     console.log("Promise");
   });

   console.log("End");
   ```
   - A. Start, Promise, End
   - B. Promise, Start, End
   - C. Start, End, Promise
   - D. End, Start, Promise

6. Which schedule microtasks? (Multi-select)
   - A. Promise.then()
   - B. queueMicrotask()
   - C. setTimeout()
   - D. Promise.catch()

7. What is the purpose of finally()?
   - A. Runs only when rejected
   - B. Runs only when fulfilled
   - C. Runs after fulfillment or rejection
   - D. Creates a Promise rejection

8. `throw error` inside catch re-throws the same error. True or False?

9. What will this print?
   ```javascript
   async function getData() {
     return 100;
   }

   getData().then((result) => {
     console.log(result);
   });
   ```
   - A. undefined
   - B. 100
   - C. ReferenceError
   - D. Promise object

10. Which statements are correct? (Multi-select)
    - A. `throw new Error("Failed")` creates an Error object.
    - B. `error.message` accesses the Error message.
    - C. finally runs only when an error occurs.
    - D. `throw error` can re-throw an existing error.

## Quiz Answer Key

| Question | Answer |
|---|---|
| Q1 | B |
| Q2 | B |
| Q3 | A, B, C |
| Q4 | False |
| Q5 | C |
| Q6 | A, B, D |
| Q7 | C |
| Q8 | True |
| Q9 | B |
| Q10 | A, B, D |

**Quiz Score:** Not recorded in the submitted code.

## Day 12 Revision

- Synchronous vs asynchronous JavaScript
- Call Stack and Web APIs
- Callbacks and Callback Hell
- Promises and Promise chaining
- Async/await
- Event Loop
- Microtasks vs tasks
- Payment Promise challenge
- throw, try, catch, finally
- Error objects and re-throwing errors

## Progress

- Completed: Day 12
- Total: 30 Days
- Progress: 12/30

**Next Day:** DOM Manipulation

#JavaScript #AsyncJavaScript #Promises #AsyncAwait #EventLoop #FrontendDevelopment #InterviewPreparation
