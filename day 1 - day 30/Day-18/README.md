# Day 18 – JavaScript Error Handling and Debugging

## Overview

Today I learned about JavaScript Error Handling and Debugging.

I covered different types of JavaScript errors, `try...catch`, `finally`, the `throw` keyword, custom errors, Error objects, Promise error handling, Async/Await error handling, and debugging techniques.

I also built a **User Registration System** using JavaScript error handling.

---

## Lesson 1 – What are Errors in JavaScript?

An error is a problem that prevents JavaScript code from executing as expected.

Example:

```javascript
console.log(userName);
```

**Output:**

```text
ReferenceError: userName is not defined
```

### Important Points

- Errors occur when something goes wrong in a program.
- Errors can stop normal code execution.
- Error handling helps prevent unexpected application failures.
- A bug is a problem in the program; it may or may not produce a JavaScript error.

---

## Lesson 2 – Types of JavaScript Errors

JavaScript provides different types of errors.

### 1. SyntaxError

Occurs when JavaScript syntax is incorrect.

```javascript
// Missing closing parenthesis
console.log("Hello";
```

### 2. ReferenceError

Occurs when accessing a variable that does not exist.

```javascript
console.log(userName);
```

### 3. TypeError

Occurs when an operation is performed on an incompatible value.

```javascript
let age = 25;

age.toUpperCase();
```

### 4. RangeError

Occurs when a value is outside its allowed range.

```javascript
let number = 10;

number.toFixed(101);
```

### 5. AggregateError

Represents multiple errors grouped together.

```javascript
const error = new AggregateError(
  [new Error("Error 1"), new Error("Error 2")],
  "Multiple errors occurred"
);

console.log(error.name);
```

**Output:**

```text
AggregateError
```

### Important Points

- SyntaxError: Incorrect syntax.
- ReferenceError: Invalid variable reference.
- TypeError: Invalid operation on a value.
- RangeError: Value outside an allowed range.
- AggregateError: Multiple errors combined into one.

---

## Lesson 3 – try...catch

`try...catch` is used to handle errors without stopping the entire application unexpectedly.

### Syntax

```javascript
try {
  // Risky code
} catch (error) {
  // Handle error
}
```

### Example

```javascript
try {
  let result = userName.toUpperCase();

  console.log(result);
} catch (error) {
  console.log("Something went wrong");
  console.log(error.message);
}
```

**Output:**

```text
Something went wrong
userName is not defined
```

### Important Points

- `try` contains code that may throw an error.
- `catch` handles the error.
- The catch block receives the Error object.
- Execution continues after a handled error.

---

## Lesson 4 – finally

The `finally` block executes after the `try` and `catch` flow completes, whether an error occurs or not.

### Example

```javascript
try {
  console.log("Try block");

  throw new Error("Something went wrong");
} catch (error) {
  console.log("Catch block:", error.message);
} finally {
  console.log("Finally block");
}
```

**Output:**

```text
Try block
Catch block: Something went wrong
Finally block
```

### Important Points

- `finally` executes after try/catch.
- It runs whether an error occurs or not.
- Commonly used for cleanup operations.
- Examples include closing resources and hiding loading indicators.

---

## Lesson 5 – throw Keyword

The `throw` keyword is used to manually create and throw an error.

### Example

```javascript
function withdraw(balance, amount) {
  if (amount > balance) {
    throw new Error("Insufficient balance");
  }

  return balance - amount;
}

try {
  console.log(withdraw(5000, 7000));
} catch (error) {
  console.log(error.message);
}
```

**Output:**

```text
Insufficient balance
```

### Important Points

- `throw` manually throws an error.
- `throw new Error()` creates and throws an Error object.
- The error can be handled using `try...catch`.
- Execution of the current function stops at the throw statement.

---

## Lesson 6 – Creating Custom Errors

Custom errors allow us to create application-specific errors.

### Example

```javascript
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function registerUser(name, age) {
  if (!name) {
    throw new ValidationError("Name is required");
  }

  if (age < 18) {
    throw new ValidationError("Age must be 18 or above");
  }

  return "Registration successful";
}

try {
  console.log(registerUser("", 22));
} catch (error) {
  console.log(error.name);
  console.log(error.message);
}
```

**Output:**

```text
ValidationError
Name is required
```

### Important Points

- Custom errors are created using classes.
- `extends Error` inherits from the built-in Error class.
- `super(message)` initializes the parent Error.
- `this.name` defines the custom error name.

---

## Lesson 7 – Error Object and Its Properties

JavaScript creates Error objects containing information about errors.

### Important Properties

| Property | Description |
|---|---|
| `error.name` | Error name or type |
| `error.message` | Error description |
| `error.stack` | Stack trace showing where the error occurred |

### Example

```javascript
try {
  let age = userAge;
} catch (error) {
  console.log(error.name);
  console.log(error.message);
  console.log(error.stack);
}
```

**Output (simplified):**

```text
ReferenceError
userAge is not defined
ReferenceError: userAge is not defined
```

### Important Points

- `error.name` identifies the error.
- `error.message` explains the error.
- `error.stack` helps developers debug errors.
- Avoid exposing internal stack traces to users in production.

---

## Lesson 8 – Handling Errors in Functions

Errors can be handled inside a function or outside a function.

### Example 1 – Handling Inside a Function

```javascript
function divide(a, b) {
  try {
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }

    return a / b;
  } catch (error) {
    return error.message;
  }
}

console.log(divide(10, 2));
console.log(divide(10, 0));
```

**Output:**

```text
5
Cannot divide by zero
```

### Example 2 – Handling Outside a Function

```javascript
function withdraw(balance, amount) {
  if (amount > balance) {
    throw new Error("Insufficient balance");
  }

  return balance - amount;
}

try {
  console.log(withdraw(5000, 7000));
} catch (error) {
  console.log(error.message);
}
```

**Output:**

```text
Insufficient balance
```

### Important Points

- Functions can handle their own errors.
- Errors can propagate to the calling function.
- The caller can decide how to handle an error.
- Avoid catching errors just to hide them.

---

## Lesson 9 – Error Handling with Promises

Promises represent asynchronous operations.

A Promise has three states:

1. Pending
2. Fulfilled
3. Rejected

We use `.catch()` to handle rejected Promises.

### Example

```javascript
const promise = new Promise((resolve, reject) => {
  reject(new Error("Something went wrong"));
});

promise
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log("Error:", error.message);
  });
```

**Output:**

```text
Error: Something went wrong
```

### Using finally with Promises

```javascript
Promise.reject(new Error("Request failed"))
  .catch((error) => {
    console.log(error.message);
  })
  .finally(() => {
    console.log("Request completed");
  });
```

**Output:**

```text
Request failed
Request completed
```

### Important Points

- `.then()` handles fulfilled results.
- `.catch()` handles rejections and errors propagated through the chain.
- `.finally()` executes when a Promise settles.
- Promise errors can propagate through chained handlers.

---

## Lesson 10 – Error Handling with Async/Await

Async/Await provides a cleaner way to work with asynchronous operations.

We use `try...catch` to handle errors with Async/Await.

### Example

```javascript
async function getUser() {
  try {
    const user = await Promise.reject(
      new Error("User not found")
    );

    console.log(user);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

getUser();
```

**Output:**

```text
Error: User not found
```

### API Example

```javascript
async function getProducts() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const products = await response.json();

    console.log(products);
  } catch (error) {
    console.log("API Error:", error.message);
  } finally {
    console.log("Request completed");
  }
}

getProducts();
```

### Important Points

- `async` functions always return Promises.
- `await` waits for a Promise to settle.
- A rejected awaited Promise throws an error.
- `try...catch` handles asynchronous errors.
- Always check `response.ok` when using Fetch API.

---

## Lesson 11 – Debugging JavaScript

Debugging means finding and fixing bugs in JavaScript code.

### 1. console.log()

Used to check variable values.

```javascript
let name = "Krish";

console.log(name);
```

### 2. console.error()

Used to display error messages.

```javascript
console.error("Something went wrong!");
```

### 3. console.table()

Displays objects or arrays in table format.

```javascript
const users = [
  { name: "Krish", age: 22 },
  { name: "Rahul", age: 25 }
];

console.table(users);
```

### 4. debugger

Pauses JavaScript execution when developer tools are open.

```javascript
let price = 100;
let quantity = 5;

debugger;

let total = price * quantity;

console.log(total);
```

### Chrome DevTools

| Tab | Purpose |
|---|---|
| Console | View logs and errors |
| Sources | Debug JavaScript |
| Network | Inspect API requests |
| Elements | Inspect HTML and CSS |

### Types of Bugs

- Syntax Error: Incorrect syntax.
- Runtime Error: Error during execution.
- Logical Error: Code runs but produces an incorrect result.

### Important Points

- Debugging helps find and fix bugs.
- `console.log()` checks values.
- `debugger` pauses execution.
- Breakpoints help inspect code step by step.
- Chrome DevTools is important for frontend debugging.

---

## Lesson 12 – Practical Project: User Registration System

### Project Features

- Validate username.
- Validate email.
- Validate age.
- Create custom errors.
- Handle errors with try/catch.
- Use finally for cleanup.

### Complete Project Code

```javascript
// ========================================
// CUSTOM ERROR CLASS
// ========================================

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}


// ========================================
// REGISTRATION FUNCTION
// ========================================

function registerUser(username, email, age) {

  if (!username) {
    throw new ValidationError("Username is required");
  }

  if (!email.includes("@")) {
    throw new ValidationError("Invalid email address");
  }

  if (age < 18) {
    throw new ValidationError("Age must be 18 or above");
  }

  return {
    username,
    email,
    age,
    message: "Registration successful"
  };
}


// ========================================
// HANDLE REGISTRATION
// ========================================

function handleRegistration(username, email, age) {

  try {

    console.log("Registration started...");

    const user = registerUser(username, email, age);

    console.log(user);

  } catch (error) {

    console.log("Registration Failed!");
    console.log("Error Type:", error.name);
    console.log("Error Message:", error.message);

  } finally {

    console.log("Registration process completed.");

  }
}


// ========================================
// TEST CASES
// ========================================

handleRegistration("Krish", "krish@gmail.com", 22);

handleRegistration("", "krish@gmail.com", 22);

handleRegistration("Rahul", "rahulgmail.com", 25);

handleRegistration("Amit", "amit@gmail.com", 16);
```

### Concepts Used

| Concept | Usage |
|---|---|
| Custom Error | ValidationError |
| extends Error | Inheritance |
| super() | Parent constructor |
| throw | Throw validation errors |
| try | Execute risky code |
| catch | Handle errors |
| finally | Cleanup |
| Error Object | error.name and error.message |

---

# JavaScript Interview Questions – Day 18

### Q1. What is Error Handling in JavaScript?

Error handling is the process of identifying and managing errors so an application can respond properly instead of failing unexpectedly.

### Q2. What is the difference between SyntaxError and ReferenceError?

- SyntaxError: Incorrect JavaScript syntax.
- ReferenceError: Accessing a variable that cannot be found.

### Q3. What is try...catch?

It is used to execute risky code and handle errors if they occur.

### Q4. Why do we use finally?

It executes after try/catch and is useful for cleanup operations.

### Q5. What is the throw keyword?

It manually throws an error.

### Q6. How do you create a Custom Error?

By creating a class that extends the built-in Error class.

### Q7. What are error.name and error.message?

- `error.name`: Identifies the error type.
- `error.message`: Describes the error.

### Q8. What happens when a function throws an error without catching it?

The error propagates to its caller until it is caught or becomes an uncaught error.

### Q9. How do you handle Promise errors?

Using `.catch()`.

### Q10. How do you handle Async/Await errors?

Using `try...catch`.

---

# Day 18 – Final Quiz

Choose the correct answer.

### Q1. Which block handles errors?

A. try  
B. catch  
C. finally  
D. throw

### Q2. Which error occurs when accessing an undefined variable?

A. TypeError  
B. SyntaxError  
C. ReferenceError  
D. RangeError

### Q3. Which block executes after try/catch whether successful or not?

A. throw  
B. then  
C. finally  
D. resolve

### Q4. Which keyword manually throws an error?

A. catch  
B. throw  
C. extends  
D. await

### Q5. How do you inherit from the built-in Error class?

A. implements Error  
B. extends Error  
C. super Error  
D. inherits Error

### Q6. Which property contains the error description?

A. error.name  
B. error.stack  
C. error.message  
D. error.type

### Q7. An uncaught function error can do what?

A. Disappear automatically  
B. Propagate to its caller  
C. Return null automatically  
D. Fix itself

### Q8. Which method handles a rejected Promise?

A. then()  
B. catch()  
C. resolve()  
D. finally()

### Q9. What handles a rejected awaited Promise inside try?

A. finally  
B. catch  
C. then  
D. resolve

### Q10. Which statement pauses code for debugging?

A. console.error()  
B. debugger  
C. pause()  
D. stop()

---

## Quiz Answer Sheet

| Question | Correct Answer |
|---|---|
| Q1 | B |
| Q2 | C |
| Q3 | C |
| Q4 | B |
| Q5 | B |
| Q6 | C |
| Q7 | B |
| Q8 | B |
| Q9 | B |
| Q10 | B |

---

## Day 18 – Learning Summary

Today I learned:

- JavaScript Errors and their types.
- try...catch and finally.
- throw keyword.
- Creating Custom Errors.
- Error Object properties.
- Error handling inside and outside functions.
- Promise error handling.
- Async/Await error handling.
- JavaScript debugging.
- Chrome DevTools.
- Practical User Registration System.

**Day 18 Completed Successfully!**

Next: **Day 19 – JavaScript Modules (import, export and module system).**