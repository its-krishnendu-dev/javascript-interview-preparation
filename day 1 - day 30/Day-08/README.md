
# Day 08 – JavaScript Scope, Hoisting & TDZ

## Overview

Today I learned about JavaScript scope, hoisting, the Temporal Dead Zone (TDZ), and the differences between `var`, `let`, and `const`.

I also practiced understanding common JavaScript results and errors, including `undefined`, `ReferenceError`, `TypeError`, and `null`.

## Topics Covered

1. Global scope
2. Function scope
3. Block scope
4. Difference between `var`, `let`, and `const`
5. Hoisting
6. Temporal Dead Zone (TDZ)
7. Variable shadowing
8. `undefined`
9. `ReferenceError`
10. `TypeError`
11. `null`

## Coding Problems Solved

### Q1. Global Scope

```javascript
var age = 22;

function showAge() {
  console.log(age);
}

showAge();
```

**Output:**
```text
22
```

**Explanation:** A variable declared in the global scope can be accessed from functions and other accessible scopes.

**Real-world use case:** Sharing application configuration or other globally accessible values.

### Q2. Function Scope

```javascript
function checkAge() {
  let userAge = 25;
  console.log(userAge);
}

checkAge();

// console.log(userAge);
// ReferenceError
```

**Output:**
```text
25
```

**Explanation:** Variables declared inside a function using `let` or `const` are accessible within that function, not outside it.

**Real-world use case:** Keeping temporary calculations and function-specific variables isolated.

### Q3. Block Scope

```javascript
{
  let name = "Krish";
  const city = "Kolkata";

  console.log(name);
  console.log(city);
}

// console.log(name); // ReferenceError
// console.log(city); // ReferenceError
```

**Output:**
```text
Krish
Kolkata
```

**Explanation:** Variables declared using `let` and `const` inside a block `{}` are accessible only within that block.

**Real-world use case:** Keeping variables used inside conditional statements and loops isolated.

### Q4. Difference Between var, let, and const

```javascript
// var: can be redeclared and reassigned
var marks = 80;
marks = 90;
var marks = 95;

console.log(marks);

// let: can be reassigned but not redeclared
let score = 70;
score = 85;

console.log(score);

// const: cannot be reassigned
const course = "MERN Stack";

console.log(course);
```

**Output:**
```text
95
85
MERN Stack
```

**Explanation:**

| Feature | var | let | const |
|---|---|---|---|
| Redeclaration in same scope | Yes | No | No |
| Reassignment | Yes | Yes | No |
| Block scoped | No | Yes | Yes |
| Function scoped | Yes | Yes | Yes |
| Must initialize when declared | No | No | Yes |

**Real-world use case:** Prefer `const` for values that should not be reassigned and `let` when a variable needs to change. Avoid `var` in modern JavaScript unless there is a specific reason to use it.

**Important:** A `const` object can still have its properties changed. `const` prevents reassignment of the variable binding, not mutation of the object.

### Q5. Hoisting

```javascript
console.log(user);

var user = "Krish";
```

**Output:**
```text
undefined
```

**Explanation:** JavaScript processes declarations before executing the code. A `var` declaration is hoisted and initialized with `undefined`, but its assignment remains at its original position.

Conceptually, this behaves like:

```javascript
var user;

console.log(user);

user = "Krish";
```

**Real-world use case:** Understanding why accessing a `var` variable before its assignment produces `undefined`.

### Q6. Temporal Dead Zone (TDZ)

```javascript
// console.log(cityName);
// ReferenceError

let cityName = "Kolkata";

console.log(cityName);
```

**Output:**
```text
Kolkata
```

**Explanation:** `let` and `const` declarations are hoisted, but they cannot be accessed before initialization. The period between entering the scope and initializing the variable is called the Temporal Dead Zone.

**Real-world use case:** Understanding errors caused by accessing variables before their declaration has been initialized.

### Q7. Practical Scope Question – Variable Shadowing

```javascript
var x = 10;

function test() {
  var x = 20;
  console.log(x);
}

test();

console.log(x);
```

**Output:**
```text
20
10
```

**Explanation:** The local variable `x` inside the function has the same name as the global variable. It shadows the global variable within the function.

**Real-world use case:** Using local variables with the same name without changing values outside a function.

## Extra Revision: Three Common Results and More

### 1. undefined

```javascript
let value;

console.log(value);
```

**Output:**
```text
undefined
```

**Explanation:** The variable exists, but no value has been assigned.

### 2. ReferenceError

```javascript
// console.log(unknownVariable);
```

**Result:**
```text
ReferenceError
```

**Explanation:** Accessing a variable that has not been declared causes a `ReferenceError`.

### 3. TypeError

```javascript
const total = 100;

// total = 200;
```

**Result:**
```text
TypeError
```

**Explanation:** Reassigning a `const` variable causes a `TypeError`.

### 4. Calling an Invalid Method

```javascript
let count = 10;

// console.log(count.toUpperCase());
```

**Result:**
```text
TypeError
```

**Explanation:** `toUpperCase()` is a string method. The value `10` is a number, so this method cannot be called on it.

### 5. null

```javascript
let result = null;

console.log(result);
```

**Output:**
```text
null
```

**Explanation:** `null` is an explicitly assigned value that represents the intentional absence of a value.

## Important Interview Concepts

### Difference Between undefined and null

| undefined | null |
|---|---|
| Usually means a value has not been assigned | Represents an intentional absence of value |
| Can be the default value of a declared variable | Must be assigned explicitly |
| `typeof undefined` is `"undefined"` | `typeof null` is `"object"` |

### Difference Between ReferenceError and TypeError

- `ReferenceError`: A variable cannot be accessed because it is not available in the current scope or has not been initialized.
- `TypeError`: An operation is invalid for the given value.

### What is Hoisting?

Hoisting is JavaScript's behavior of processing declarations before executing the code.

### What is TDZ?

The Temporal Dead Zone is the period when a `let` or `const` variable exists in its scope but cannot yet be accessed because it has not been initialized.

### What is Variable Shadowing?

Variable shadowing occurs when a variable in an inner scope uses the same name as a variable in an outer scope.

## Technologies Used

- JavaScript
- `var`, `let`, and `const`
- Global scope
- Function scope
- Block scope
- Hoisting
- Temporal Dead Zone
- JavaScript errors

## Key Learning Outcomes

- Understood global, function, and block scope.
- Learned the differences between `var`, `let`, and `const`.
- Understood JavaScript hoisting.
- Learned why `let` and `const` cannot be accessed before initialization.
- Understood variable shadowing.
- Learned the differences between `undefined`, `null`, `ReferenceError`, and `TypeError`.
- Practiced identifying common JavaScript errors.

## Day 08 Revision Quiz

1. What is the output?
   ```javascript
   let age;
   console.log(age);
   ```
   - A. ReferenceError
   - B. TypeError
   - C. undefined
   - D. null

2. What happens here?
   ```javascript
   console.log(city);
   ```
   - A. undefined
   - B. TypeError
   - C. ReferenceError
   - D. null

3. What happens?
   ```javascript
   const score = 50;
   score = 90;
   ```
   - A. undefined
   - B. ReferenceError
   - C. 90
   - D. TypeError

4. What happens?
   ```javascript
   function welcome() {
     let message = "Hello";
   }

   console.log(message);
   ```
   - A. Hello
   - B. undefined
   - C. TypeError
   - D. ReferenceError

5. What is printed?
   ```javascript
   console.log(user);
   var user = "Krish";
   ```
   - A. ReferenceError
   - B. Krish
   - C. undefined
   - D. TypeError

6. What happens?
   ```javascript
   let count = 10;
   console.log(count.toUpperCase());
   ```
   - A. TypeError
   - B. ReferenceError
   - C. undefined
   - D. 10

7. What happens?
   ```javascript
   console.log(name);
   let name = "Krish";
   ```
   - A. ReferenceError
   - B. undefined
   - C. Krish
   - D. TypeError

8. What is the result?
   ```javascript
   let result = null;
   console.log(result);
   ```
   - A. undefined
   - B. TypeError
   - C. null
   - D. ReferenceError

9. What happens?
   ```javascript
   let person;
   console.log(person.age);
   ```
   - A. undefined
   - B. TypeError
   - C. ReferenceError
   - D. null

10. Which statement is correct?
    - A. undefined is always an error.
    - B. ReferenceError happens when a variable is declared without a value.
    - C. All three mean the same thing.
    - D. TypeError happens when an operation is invalid for a value.

## Quiz Result

| Result | Score |
|---|---:|
| Total Questions | 10 |
| Correct Answers | 7 |
| Incorrect Answers | 3 |
| **Final Score** | **7/10** |

### Revision Required

- Q7 – Temporal Dead Zone and ReferenceError
- Q8 – Understanding null
- Q9 – Accessing a property on undefined

## Day 08 Revision

- Global scope
- Function scope
- Block scope
- var vs let vs const
- Hoisting
- Temporal Dead Zone
- Variable shadowing
- undefined vs null
- ReferenceError vs TypeError

## Progress

- Completed: Day 08
- Total: 30 Days
- Progress: 8/30

**Next Day:** Continue JavaScript Interview Preparation.

#JavaScript #Scope #Hoisting #TemporalDeadZone #FrontendDevelopment #InterviewPreparation
