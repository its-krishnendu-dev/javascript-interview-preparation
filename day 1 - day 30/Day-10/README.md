
# Day 10 – JavaScript this Keyword and Execution Context

## Overview

Today I learned about the JavaScript `this` keyword and how its value depends on how a function is called.

I practiced `this` in object methods, global context, regular functions, arrow functions, and the `call()`, `apply()`, and `bind()` methods.

I also completed a practical employee-details challenge.

## Topics Covered

1. Understanding `this`
2. `this` in global context
3. `this` inside object methods
4. `this` inside regular functions
5. `this` inside arrow functions
6. `call()`, `apply()`, and `bind()`
7. Practical employee-details challenge

## Lessons and Coding Problems

### Lesson 1 – What is this?

```javascript
const student = {
  name: "Krish",

  welcome: function() {
    console.log(this.name);
  }
};

student.welcome();
```

**Output:**
```text
Krish
```

**Explanation:** In this method call, `this` refers to the object used to call the method: `student`.

**Real-world use case:** Accessing a user's name or other properties from an object method.

### Lesson 2 – this in Global Context

```javascript
console.log(this);
```

**Browser classic script:** At the top level, `this` generally refers to the `window` object.

**Important:** The result depends on the JavaScript environment and module type.

- Browser classic script: top-level `this` is generally `window`.
- Browser ES module: top-level `this` is `undefined`.
- Node.js CommonJS: top-level `this` is generally `module.exports`.

**Real-world use case:** Understanding why the same JavaScript code can behave differently in browsers, modules, and Node.js.

### Lesson 3 – this Inside Object Methods

```javascript
const user = {
  name: "Rahul",

  getName: function() {
    return this.name;
  }
};

console.log(user.getName());
```

**Output:**
```text
Rahul
```

**Explanation:** The method is called through `user`, so `this` refers to the `user` object.

**Real-world use case:** Creating methods that access or update object properties.

### Lesson 4 – this Inside Regular Functions

```javascript
"use strict";

function display() {
  console.log(this);
}

display();
```

**Output:**
```text
undefined
```

**Explanation:** In strict mode, a standalone regular function call does not substitute the global object for `this`. Its value is `undefined`.

**Real-world use case:** Understanding function behavior in strict-mode JavaScript and avoiding assumptions about the global object.

### Lesson 5 – this Inside Arrow Functions

```javascript
const arrowStudent = {
  name: "Krish",

  welcome: function() {
    const showName = () => {
      console.log(this.name);
    };

    showName();
  }
};

arrowStudent.welcome();
```

**Output:**
```text
Krish
```

**Explanation:** Arrow functions do not have their own `this`. They inherit `this` from their surrounding lexical scope.

Here, the arrow function inherits `this` from the `welcome()` method.

**Important:** An arrow function used directly as an object method does not automatically receive the object as `this`.

**Real-world use case:** Using arrow functions inside object methods, event handlers, or callbacks when the surrounding `this` needs to be preserved.

### Lesson 6 – call(), apply(), and bind()

```javascript
const employee = {
  name: "Krish"
};

function showName() {
  console.log(this.name);
}

// call(): Executes immediately.
showName.call(employee);

// apply(): Executes immediately and accepts arguments as an array.
function addNumbers(a, b) {
  console.log(this.name, a + b);
}

addNumbers.apply(employee, [10, 20]);

// bind(): Returns a new function.
const boundFunction = showName.bind(employee);

boundFunction();
```

**Output:**
```text
Krish
Krish 30
Krish
```

**Explanation:**

| Method | Purpose |
|---|---|
| `call()` | Executes a function immediately with a specified `this` value and separate arguments |
| `apply()` | Executes a function immediately with a specified `this` value and arguments in an array |
| `bind()` | Returns a new function with a specified `this` value |

**Real-world use case:** Reusing a function with different objects, preserving a method's context, or passing a bound method as a callback.

### Lesson 7 – Practical Employee Details Challenge

```javascript
const employeeDetails = {
  name: "Krish",
  salary: 30000,

  showDetails: function() {
    const userDetails = () => {
      console.log(this.name);
      console.log(this.salary);
    };

    userDetails();
  }
};

employeeDetails.showDetails();
```

**Output:**
```text
Krish
30000
```

**Explanation:** The arrow function inherits `this` from the regular `showDetails()` method. Therefore, it can access the employee's name and salary.

**Real-world use case:** Accessing object data inside nested callbacks without losing the surrounding `this` context.

## Important Interview Concepts

### What is this?

`this` is a special value whose meaning depends on the function's execution context and how the function is called.

### Difference Between Regular and Arrow Functions

| Regular Function | Arrow Function |
|---|---|
| Has its own `this` based on the call | Inherits `this` lexically |
| Can be used as a constructor with `new` | Cannot be used as a constructor |
| Has its own `arguments` object | Does not have its own `arguments` object |
| Can use `call`, `apply`, and `bind` to set `this` | These methods cannot change its lexical `this` |

### Difference Between call(), apply(), and bind()

```javascript
const user = {
  name: "Krish"
};

function greet(city, country) {
  console.log(this.name, city, country);
}

greet.call(user, "Kolkata", "India");

greet.apply(user, ["Kolkata", "India"]);

const newFunction = greet.bind(user, "Kolkata", "India");
newFunction();
```

All three use `user` as the `this` value. The difference is how they execute and accept arguments.

## Technologies Used

- JavaScript
- Objects and methods
- Regular functions
- Arrow functions
- `this`
- `call()`
- `apply()`
- `bind()`

## Key Learning Outcomes

- Understood the `this` keyword.
- Learned how `this` behaves in object methods.
- Practiced understanding global and standalone function contexts.
- Learned lexical `this` in arrow functions.
- Understood the difference between `call()`, `apply()`, and `bind()`.
- Built a practical employee-details example.

## Day 10 Revision Quiz

1. What does `this` refer to inside an object method called using `student.welcome()`?
   - A. window
   - B. student
   - C. undefined
   - D. null

2. In a browser's global classic script, what does `this` usually refer to?
   - A. document
   - B. window
   - C. undefined
   - D. null

3. What is the output?
   ```javascript
   const user = {
     name: "Rahul",
     show: function() {
       console.log(this.name);
     }
   };

   user.show();
   ```
   - A. undefined
   - B. Rahul
   - C. user
   - D. ReferenceError

4. What is the value of `this` inside a standalone regular function in strict mode?
   - A. window
   - B. null
   - C. undefined
   - D. document

5. Do arrow functions have their own `this`?
   - A. Yes, always
   - B. No, they inherit it from surrounding scope
   - C. They always use window
   - D. They always use undefined

6. What is the output?
   ```javascript
   const user = {
     name: "Krish",
     show: function() {
       const display = () => console.log(this.name);
       display();
     }
   };

   user.show();
   ```
   - A. undefined
   - B. Krish
   - C. window
   - D. ReferenceError

7. Which method calls a function immediately and accepts arguments separately?
   - A. bind()
   - B. apply()
   - C. call()
   - D. map()

8. Which method accepts function arguments as an array?
   - A. call()
   - B. apply()
   - C. bind()
   - D. filter()

9. What does `bind()` return?
   - A. The function's output
   - B. A new function with a fixed `this` value
   - C. An array
   - D. undefined

10. What is the output?
    ```javascript
    const user = { name: "Amit" };

    function show() {
      console.log(this.name);
    }

    const newFunc = show.bind(user);
    newFunc();
    ```
    - A. undefined
    - B. Amit
    - C. user
    - D. TypeError

## Quiz Result

- Lessons completed: 7/7
- Lesson questions: 6/6
- Practical coding challenge: 10/10
- Revision quiz: 10/10
- Quiz percentage: 100%

## Day 10 Revision

- Understanding `this`
- Global context
- Object methods
- Regular functions
- Arrow functions
- `call()`, `apply()`, and `bind()`
- Practical employee-details challenge

## Progress

- Completed: Day 10
- Total: 30 Days
- Progress: 10/30

**Next Day:** JavaScript Prototypes and Inheritance

#JavaScript #ThisKeyword #ExecutionContext #CallApplyBind #FrontendDevelopment #InterviewPreparation
