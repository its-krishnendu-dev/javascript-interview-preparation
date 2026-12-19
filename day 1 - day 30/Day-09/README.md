
# Day 09 – JavaScript Lexical Scope and Closures

## Overview

Today I learned about lexical scope, inner and outer functions, closures, and how JavaScript functions remember variables from their outer scope.

I also practiced creating private variables, independent counters, and a practical closure-based bank account.

## Topics Covered

1. Lexical scope
2. Inner and outer functions
3. Understanding closures
4. Preserving variables using closures
5. Private variables
6. Independent closures
7. Practical counter challenge

## Lessons and Coding Problems

### Lesson 1 – Lexical Scope

```javascript
let name = "Krish";

function welcome() {
  console.log(name);
}

welcome();
```

**Output:**
```text
Krish
```

**Explanation:** Lexical scope means a function can access variables based on where the function is defined in the source code.

The `welcome()` function can access `name` because the variable is declared in its outer scope.

**Real-world use case:** Functions accessing shared configuration or user information from an outer scope.

### Lesson 2 – Inner and Outer Functions

```javascript
function outer() {
  let message = "Hello";

  function inner() {
    console.log(message);
  }

  inner();
}

outer();
```

**Output:**
```text
Hello
```

**Explanation:** An inner function can access variables declared in its outer function because of lexical scope.

**Real-world use case:** Organizing related functionality inside functions while sharing data between them.

### Lesson 3 – Understanding Closures

```javascript
function outerFunction() {
  let message = "Hello Krish";

  function innerFunction() {
    console.log(message);
  }

  return innerFunction;
}

const returnedFunction = outerFunction();

returnedFunction();
```

**Output:**
```text
Hello Krish
```

**Explanation:** A closure is created when a function retains access to variables from its lexical scope, even after the outer function has finished executing.

Here, `innerFunction` remembers the `message` variable after `outerFunction()` returns.

**Real-world use case:** Preserving data for event handlers, callbacks, and functions that need to remember previous values.

### Lesson 4 – Variables Remembered by Closures

```javascript
function counter() {
  let count = 0;

  function increase() {
    count++;
    console.log(count);
  }

  return increase;
}

const countResult = counter();

countResult();
countResult();
countResult();
```

**Output:**
```text
1
2
3
```

**Explanation:** The returned function remembers the same `count` variable between calls. It does not create a new count variable every time `increase()` runs.

**Real-world use case:** Tracking clicks, user interactions, or the number of completed tasks.

### Lesson 5 – Practical Closure Example: Private Variables

```javascript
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

account.checkBalance();
account.deposit(500);
account.checkBalance();

console.log(account.balance);
```

**Output:**
```text
1000
Deposited: 500
1500
undefined
```

**Explanation:**

- `balance` is declared inside `bankAccount()`.
- `checkBalance()` can access it through a closure.
- `deposit()` can update it through a closure.
- The returned object exposes only the two methods.
- `account.balance` is `undefined` because `balance` is not a property of the returned object.

**Real-world use case:** Creating a bank account module where the balance can only be accessed or updated through controlled methods.

### Lesson 6 – Independent Closures

```javascript
function createCounter() {
  let count = 0;

  return function() {
    count++;
    console.log(count);
  };
}

const first = createCounter();

first();
first();
first();

const second = createCounter();

second();
```

**Output:**
```text
1
2
3
1
```

**Explanation:** Every call to `createCounter()` creates a new execution context and a separate `count` variable.

Therefore, `first` and `second` maintain independent values.

**Real-world use case:** Managing separate counters for different users, components, or independent tasks.

### Lesson 7 – Practical Coding Challenge

```javascript
function createNewCounter() {
  let count = 0;

  function increase() {
    count++;
    console.log(count);
  }

  return increase;
}

const returnedCounter = createNewCounter();

returnedCounter();
returnedCounter();
returnedCounter();
```

**Output:**
```text
1
2
3
```

**Explanation:** This challenge demonstrates how a closure preserves state between multiple function calls.

**Real-world use case:** Creating a reusable click counter or tracking the number of actions performed by a user.

## Important Interview Concepts

### What is Lexical Scope?

Lexical scope means a function can access variables from the scope in which it was defined.

### What is a Closure?

A closure is a function together with its retained access to variables from its surrounding lexical environment.

### Why Do We Use Closures?

- To preserve variables between function calls.
- To create private variables.
- To maintain state.
- To create independent counters.
- To build reusable functions and callbacks.

### How Do Closures Create Private Variables?

Variables declared inside an outer function cannot normally be accessed directly from outside. Inner functions can provide controlled access to those variables.

```javascript
function createUser() {
  let password = "secret123";

  return {
    checkPassword: function() {
      return password;
    }
  };
}

const user = createUser();

console.log(user.checkPassword());
console.log(user.password);
```

**Output:**
```text
secret123
undefined
```

## Important Difference: Lexical Scope vs Closure

| Lexical Scope | Closure |
|---|---|
| Determines where variables can be accessed | Preserves access to an outer lexical environment |
| Based on where code is defined | Commonly observed when an inner function outlives its outer function |
| Exists as part of JavaScript scope rules | Allows functions to retain access to outer variables |

## Technologies Used

- JavaScript
- Functions
- Lexical scope
- Closures
- Nested functions
- Returned functions

## Key Learning Outcomes

- Understood lexical scope.
- Learned how inner functions access outer variables.
- Understood how closures work.
- Practiced preserving variables between function calls.
- Learned how closures create private variables.
- Built independent counters using closures.
- Implemented a practical bank account example.

## Day 09 Interview Revision Quiz

1. What is lexical scope?
   - A. A function can access variables based on where it is defined.
   - B. A function can access every variable.
   - C. A variable can only be global.
   - D. A function cannot access outer variables.

2. What is the output?
   ```javascript
   let x = 10;

   function outer() {
     let y = 20;

     function inner() {
       console.log(x + y);
     }

     inner();
   }

   outer();
   ```
   - A. 10
   - B. 20
   - C. 30
   - D. undefined

3. What is a closure?
   - A. A loop inside a function.
   - B. An inner function remembering variables from its outer scope.
   - C. A function that cannot return.
   - D. A global variable.

4. What is the output?
   ```javascript
   function outer() {
     let count = 5;

     return function() {
       console.log(count);
     };
   }

   const result = outer();
   result();
   ```
   - A. 0
   - B. undefined
   - C. 5
   - D. ReferenceError

5. What is the output?
   ```javascript
   function counter() {
     let count = 0;

     return function() {
       count++;
       console.log(count);
     };
   }

   const result = counter();

   result();
   result();
   ```
   - A. 0, 0
   - B. 1, 1
   - C. 1, 2
   - D. 2, 2

6. What is printed?
   ```javascript
   function create() {
     let name = "Krish";

     return function() {
       console.log(name);
     };
   }

   const fn = create();
   fn();
   ```
   - A. undefined
   - B. Krish
   - C. null
   - D. ReferenceError

7. What is the output?
   ```javascript
   function counter() {
     let count = 0;

     return function() {
       count++;
       console.log(count);
     };
   }

   const first = counter();
   const second = counter();

   first();
   second();
   ```
   - A. 1, 2
   - B. 1, 1
   - C. 2, 2
   - D. 0, 0

8. Can an inner function access a variable declared in its outer function?
   - A. No
   - B. Only with `this`
   - C. Yes, through lexical scope
   - D. Only using `globalThis`

9. What is the output?
   ```javascript
   function account() {
     let balance = 500;

     return {
       show: function() {
         console.log(balance);
       }
     };
   }

   const myAccount = account();

   myAccount.show();
   console.log(myAccount.balance);
   ```
   - A. 500, 500
   - B. undefined, undefined
   - C. 500, undefined
   - D. ReferenceError

10. What is one practical use of closures?
    - A. Creating private variables and preserving state.
    - B. Removing all global variables.
    - C. Replacing every JavaScript loop.
    - D. Preventing functions from returning values.

## Quiz Result

- Lessons covered: 7/7
- Quiz score: 9/10
- Percentage: 90%

## Day 09 Revision

- Lexical scope
- Inner and outer functions
- Closures
- Preserving variables
- Private variables
- Independent closures
- Practical counter challenge

## Progress

- Completed: Day 09
- Total: 30 Days
- Progress: 9/30

**Next Day:** JavaScript `this` Keyword and Execution Context

#JavaScript #Closures #LexicalScope #FrontendDevelopment #InterviewPreparation
