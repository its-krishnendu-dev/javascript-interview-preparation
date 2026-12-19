
# Day 16 – JavaScript Error Handling

## Overview

Today I learned about JavaScript Error Handling, different types of errors, try...catch, finally, throw statements, custom errors, Error objects, Promise error handling, and async/await error handling.

I also built a **User Registration System** using JavaScript with custom error classes, input validation, Promises, and async/await.

## Concepts Covered

### 1. What are Errors in JavaScript?

- An error is a problem that occurs during code execution.
- Errors can interrupt the normal execution of a program.
- JavaScript provides different types of errors.
- Uncaught runtime errors stop the current execution path.

### 2. Types of JavaScript Errors

- SyntaxError – Occurs when JavaScript syntax is incorrect.
- ReferenceError – Occurs when accessing an undefined variable.
- TypeError – Occurs when performing an invalid operation on a value.
- RangeError – Occurs when a value is outside an allowed range.

### 3. try...catch

- `try` contains code that might throw an error.
- `catch` handles errors thrown inside the try block.
- The error object provides information about the error.
- Execution can continue after a handled error.

Example:

```javascript
try {
  console.log(userName);
} catch (error) {
  console.log("Something went wrong!");
  console.log(error.message);
}
```

### 4. finally Block

- The finally block executes whether an error occurs or not under normal execution.
- It is useful for cleanup operations.
- It can be used with try...catch.
- It is commonly used to stop loading indicators and release resources.

Example:

```javascript
try {
  console.log("Payment processing...");
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Payment process completed");
}
```

### 5. throw Statement

- The `throw` statement manually throws an error or another value.
- It helps stop execution when a condition is not satisfied.
- It is commonly used for validation.
- Prefer throwing Error objects instead of strings.

Example:

```javascript
function checkAge(age) {
  if (age < 18) {
    throw new Error("You must be 18 or older");
  }

  console.log("Registration successful");
}

try {
  checkAge(15);
} catch (error) {
  console.log(error.message);
}
```

### 6. Creating Custom Errors

- Custom errors allow us to create application-specific error types.
- Custom errors can extend the built-in Error class.
- `super(message)` calls the parent Error constructor.
- `this.name` sets the custom error name.
- `instanceof` helps identify specific error types.

Example:

```javascript
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

throw new ValidationError("Invalid user details");
```

### 7. JavaScript Error Object

- Error objects contain information about errors.
- `error.name` – Returns the error name.
- `error.message` – Returns the error description.
- `error.stack` – Provides debugging information and the call stack.

Example:

```javascript
try {
  throw new Error("Something went wrong");
} catch (error) {
  console.log(error.name);
  console.log(error.message);
  console.log(error.stack);
}
```

### 8. Error vs throw

- `Error` is a built-in JavaScript constructor.
- `new Error()` creates an Error object.
- `throw` is a statement that throws a value.
- Creating an Error object alone does not throw it.
- `throw new Error()` creates and throws an error.

Example:

```javascript
const error = new Error("Something went wrong");

throw error;
```

### 9. Error Handling in Functions

- Errors can be handled inside functions.
- Functions can throw errors to their callers.
- Callers can handle errors using try...catch.
- Error handling can be separated from business logic.

Example:

```javascript
function withdrawMoney(balance, amount) {
  if (amount > balance) {
    throw new Error("Insufficient balance");
  }

  return balance - amount;
}

try {
  const remainingBalance = withdrawMoney(5000, 7000);
  console.log(remainingBalance);
} catch (error) {
  console.log(error.message);
}
```

### 10. Error Handling with Promises

- Promises represent asynchronous operations.
- A Promise can be pending, fulfilled, or rejected.
- `.then()` handles fulfillment.
- `.catch()` handles rejection.
- `.finally()` executes after the Promise settles.
- Errors thrown inside earlier `.then()` handlers can be caught using `.catch()`.

Example:

```javascript
const payment = new Promise((resolve, reject) => {
  const paymentSuccess = false;

  if (paymentSuccess) {
    resolve("Payment Successful");
  } else {
    reject(new Error("Payment Failed"));
  }
});

payment
  .then((result) => console.log(result))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Payment process completed"));
```

### 11. Error Handling with async/await

- `async` functions return Promises.
- `await` waits for a Promise to settle.
- `try...catch` handles rejected Promises when awaited.
- Errors can also be manually thrown inside async functions.
- API response status should be checked using `response.ok`.

Example:

```javascript
async function getUser() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }

    const user = await response.json();

    console.log(user.name);

  } catch (error) {
    console.log(error.message);
  }
}

getUser();
```

### 12. Real-World Error Handling

- Combined custom errors and validation.
- Used throw for invalid user details.
- Used Promises for asynchronous registration.
- Used async/await for handling asynchronous operations.
- Used try...catch for centralized error handling.
- Used finally for cleanup.

---

## Mini Project – User Registration System

### Project Description

Built a User Registration System using JavaScript with custom error handling, user input validation, Promises, and async/await.

The application validates user details and handles registration errors using custom error classes.

### Project Structure

```text
day16/
│
└── day16.js
```

### Custom Error Class

```javascript
class RegistrationError extends Error {
  constructor(message) {
    super(message);
    this.name = "RegistrationError";
  }
}
```

### User Validation

- Check whether the username is provided.
- Validate the email address.
- Check password length.
- Throw custom errors when validation fails.

### Registration Features

- Validate user details.
- Register users asynchronously.
- Handle validation errors.
- Handle unexpected errors.
- Display success or failure messages.
- Execute cleanup using finally.

### Technologies Used

- JavaScript
- ES6+ Features
- Promises
- async/await
- Error Handling
- Custom Error Classes
- Fetch API

### Features Implemented

- JavaScript error identification.
- try...catch error handling.
- finally block.
- throw statement.
- Custom Error classes.
- Error object properties.
- Function-level error handling.
- Promise rejection handling.
- async/await error handling.
- User registration validation.
- Centralized error handling.

### Learning Outcomes

After completing Day 16, I understand:

- How JavaScript errors work.
- Different types of JavaScript errors.
- How to handle errors using try...catch.
- Why and when to use finally.
- How to throw errors manually.
- How to create custom error classes.
- How to work with Error object properties.
- The difference between Error and throw.
- How errors propagate between functions.
- How to handle rejected Promises.
- How to handle asynchronous errors using async/await.
- How to implement error handling in real-world applications.

---

---

## Day 16 – JavaScript Error Handling Quiz

Tested my understanding of JavaScript Error Handling through 10 interview-style questions.

### Questions

**Q1. What happens when JavaScript encounters an uncaught runtime error?**

- A. JavaScript automatically fixes the error.
- B. The current execution stops and the error propagates.
- C. JavaScript ignores the error.
- D. The browser restarts the program.

**Q2. Which of the following are JavaScript error types? (Select all that apply)**

- A. SyntaxError
- B. ReferenceError
- C. TypeError
- D. LoopError

**Q3. What happens when an error occurs inside a try block?**

- A. The application always stops.
- B. JavaScript executes the catch block.
- C. JavaScript ignores the error.
- D. JavaScript executes the try block again.

**Q4. True or False: The finally block normally executes whether an error occurs or not.**

- A. True
- B. False

**Q5. What is the purpose of the throw statement?**

- A. To ignore errors.
- B. To manually throw an error or value.
- C. To restart a function.
- D. To execute the finally block.

**Q6. Why do we use extends Error when creating a custom error class?**

- A. To convert errors into strings.
- B. To inherit built-in Error functionality.
- C. To prevent errors from occurring.
- D. To automatically execute catch.

**Q7. Which properties are available on a JavaScript Error object? (Select all that apply)**

- A. name
- B. message
- C. stack
- D. username

**Q8. True or False: Creating an Error object using new Error() automatically throws that error.**

- A. True
- B. False

**Q9. Which method is commonly used to handle a rejected Promise?**

- A. .then()
- B. .catch()
- C. .map()
- D. .filter()

**Q10. What happens when an awaited Promise rejects inside a try block?**

- A. JavaScript ignores the rejection.
- B. Execution moves to the catch block.
- C. The async function automatically restarts.
- D. The Promise becomes fulfilled.

---

### Answer Key and Explanations

| Question | Correct Answer | Explanation |
|---|---|---|
| Q1 | B | Uncaught errors interrupt the current execution path. |
| Q2 | A, B, C | SyntaxError, ReferenceError, and TypeError are built-in error types. |
| Q3 | B | The catch block handles an error thrown inside try. |
| Q4 | A – True | Finally normally executes regardless of success or failure. |
| Q5 | B | throw manually throws a value or error. |
| Q6 | B | extends Error inherits built-in Error functionality. |
| Q7 | A, B, C | Error objects provide name, message, and stack. |
| Q8 | B – False | Creating an Error object does not throw it. |
| Q9 | B | catch handles rejected Promises. |
| Q10 | B | A rejected awaited Promise transfers execution to catch. |

---

### Quiz Result

- Total Questions: 10
- Correct Answers: ___ / 10
- Score: ___ / 100
- Status: Completed

### Topics Revised

- JavaScript Error Types
- try...catch and finally
- throw Statement
- Custom Error Classes
- Error Object Properties
- Error vs throw
- Function Error Handling
- Promise Error Handling
- async/await Error Handling
- Real-World Error Handling

---


## Interview Preparation

1. What are errors in JavaScript?
2. What are the different types of JavaScript errors?
3. What is the difference between SyntaxError, ReferenceError, and TypeError?
4. What is try...catch?
5. What is the purpose of the finally block?
6. What is the throw statement?
7. How do you create a custom Error class?
8. What is the purpose of `extends Error`?
9. What are `error.name`, `error.message`, and `error.stack`?
10. What is the difference between Error and throw?
11. How do errors propagate between functions?
12. How do you handle rejected Promises?
13. What is the difference between Promise `.catch()` and try...catch?
14. How do you handle errors using async/await?
15. Why should we check `response.ok` when using fetch?
16. What are real-world use cases of JavaScript error handling?

---

## Progress

- [x] Day 1 – JavaScript Fundamentals
- [x] Day 2 – JavaScript Basics
- [x] Day 3 – JavaScript Operators
- [x] Day 4 – JavaScript Conditions
- [x] Day 5 – JavaScript Loops
- [x] Day 6 – JavaScript Functions
- [x] Day 7 – JavaScript Arrays
- [x] Day 8 – JavaScript Objects
- [x] Day 9 – JavaScript Array Methods
- [x] Day 10 – JavaScript Object Methods
- [x] Day 11 – Prototypes and Inheritance
- [x] Day 12 – Asynchronous Programming
- [x] Day 13 – DOM Manipulation
- [x] Day 14 – Events and Event Handling
- [x] Day 15 – ES6+ Features
- [x] Day 16 – JavaScript Error Handling

**Completed: 16 / 30 Days**

---

**Next:** Day 17 – JavaScript Modules (ES Modules and CommonJS)

#JavaScript #ErrorHandling #FrontendDevelopment #JavaScriptInterview #MERNStack #LearningJavaScript #100DaysOfCode
