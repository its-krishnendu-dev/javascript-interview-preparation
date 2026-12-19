
# Day 07 – JavaScript Functions

## Overview

Today I learned about JavaScript functions and how to create reusable blocks of code.

I practiced function declarations, parameters, arguments, return statements, function expressions, arrow functions, and callback functions. I also solved a practical problem to find the largest of three numbers.

## Topics Covered

1. Function declaration
2. Function parameters and arguments
3. Return statement
4. Function expression
5. Arrow function
6. Callback function
7. Finding the largest of three numbers

## Coding Problems Solved

### Q1. Function Declaration

```javascript
function welcome() {
  console.log("Hello Krish, Welcome to JavaScript!");
}

welcome();
```

**Output:**
```text
Hello Krish, Welcome to JavaScript!
```

**Explanation:** A function declaration defines a reusable block of code. It executes when we call the function.

**Real-world use case:** Displaying welcome messages when a user opens an application.

### Q2. Function Parameters and Arguments

```javascript
function addNumbers(a, b) {
  console.log(a + b);
}

addNumbers(10, 20);
```

**Output:**
```text
30
```

**Explanation:**
- `a` and `b` are parameters.
- `10` and `20` are arguments.
- The function adds the two values.

**Real-world use case:** Calculating a product's total price using quantity and unit price.

### Q3. Return Statement

```javascript
function multiplyNumbers(a, b) {
  return a * b;
}

const multiplyResult = multiplyNumbers(10, 20);

console.log(multiplyResult);
```

**Output:**
```text
200
```

**Explanation:** The `return` statement sends a value back to the caller and ends the current function execution.

**Real-world use case:** Calculating totals that need to be reused in other parts of an application.

### Q4. Function Expression

```javascript
const subtractNumbers = function(a, b) {
  return a - b;
};

const subtractResult = subtractNumbers(50, 20);

console.log(subtractResult);
```

**Output:**
```text
30
```

**Explanation:** A function expression stores a function inside a variable.

**Real-world use case:** Assigning reusable functions to variables or passing them as callbacks.

### Q5. Arrow Function

```javascript
const squareNumber = (num) => {
  let result = num * num;
  return result;
};

const squareResult = squareNumber(5);

console.log(squareResult);
```

**Output:**
```text
25
```

**Explanation:** Arrow functions provide a shorter syntax for writing functions.

**Real-world use case:** Writing concise callback functions when working with array methods such as `map()` and `filter()`.

### Q6. Callback Function

```javascript
const displayMessage = function() {
  console.log("Hello World");
};

const processUser = function(callback) {
  callback();
};

processUser(displayMessage);
```

**Output:**
```text
Hello World
```

**Explanation:** A callback is a function passed as an argument to another function. The receiving function can execute it when needed.

**Real-world use case:** Handling button clicks and executing code after an asynchronous operation completes.

### Q7. Find the Largest of Three Numbers

```javascript
const findLargest = function(a, b, c) {
  if (a > b && a > c) {
    return a;
  } else if (b > a && b > c) {
    return b;
  } else {
    return c;
  }
};

const finalValue = findLargest(10, 25, 15);

console.log("Largest Number Is:", finalValue);
```

**Output:**
```text
Largest Number Is: 25
```

**Explanation:** The function compares three numbers using conditional statements and returns the largest value.

**Real-world use case:** Comparing prices, scores, or performance values.

### Additional Practice: Arrow Function Version

```javascript
const findLargestArrow = (a, b, c) => {
  if (a > b && a > c) {
    return a;
  } else if (b > a && b > c) {
    return b;
  } else {
    return c;
  }
};

console.log(findLargestArrow(10, 25, 15));
```

**Output:**
```text
25
```

**Note:** Both versions work for the supplied example. If two or more numbers share the maximum value, the `else` branch still returns that maximum value.

## Important Function Concepts

| Concept | Meaning |
|---|---|
| Function declaration | Defines a named function |
| Parameter | Variable listed in a function definition |
| Argument | Actual value passed during a function call |
| Return | Sends a value back and ends function execution |
| Function expression | Stores a function in a variable |
| Arrow function | Shorter function syntax |
| Callback | Function passed to another function |

## Important Interview Concepts

### Difference Between Parameters and Arguments

```javascript
function add(a, b) {
  return a + b;
}

add(10, 20);
```

- `a` and `b` are parameters.
- `10` and `20` are arguments.

### Difference Between console.log() and return

- `console.log()` displays information in the console.
- `return` sends a value back to the caller.
- A function without an explicit return statement returns `undefined`.

### What happens after return?

Statements written after an executed `return` statement in the same function are not executed.

### What is a callback function?

A callback is a function passed to another function as an argument.

```javascript
function processUser(callback) {
  callback();
}

function welcome() {
  console.log("Welcome!");
}

processUser(welcome);
```

### Does calling a function require parentheses?

Yes. Calling `welcome()` invokes the function, while passing `welcome` passes the function itself as a value.

## Technologies Used

- JavaScript
- Function declarations
- Function expressions
- Arrow functions
- Callbacks
- Conditional statements

## Key Learning Outcomes

- Learned how to create and call functions.
- Understood parameters and arguments.
- Learned how to return values from functions.
- Practiced function expressions and arrow functions.
- Understood how callback functions work.
- Solved a practical comparison problem using functions.

## Day 07 Quiz – Round 1

1. What does a function declaration do?

2. What is the output?
   ```javascript
   function add(a, b) {
     return a + b;
   }
   console.log(add(5, 7));
   ```

3. In `function multiply(a, b)`, what are `a` and `b` called?

4. A JavaScript function without an explicit return statement returns `undefined`. True or False?

5. Which is a valid function expression?
   ```javascript
   const greet = function() {};
   ```

6. What is the output?
   ```javascript
   const square = (num) => num * num;
   console.log(square(4));
   ```

7. Which statements about `return` are correct?
   - It ends the current function execution.
   - It sends a value back to the caller.
   - Its returned value can be stored in a variable.

8. Calling `processUser(displayMessage)` passes the function itself as an argument. True or False?

9. What is the output?
   ```javascript
   function test() {
     console.log("Hello");
   }

   const result = test();
   console.log(result);
   ```

10. Which function call correctly passes 10 and 20?
    ```javascript
    const addNumbers = (a, b) => a + b;
    ```

## Revision Quiz – Round 2

1. What is the output?
   ```javascript
   function welcome(name) {
     return "Hello " + name;
   }
   console.log(welcome("Krish"));
   ```

2. What is the output?
   ```javascript
   const calculate = function(a, b) {
     return a - b;
   };
   console.log(calculate(30, 10));
   ```

3. Which symbol is used in an arrow function?

4. A function expression can be assigned to a `const` variable. True or False?

5. What is the output?
   ```javascript
   function demo() {
     return 10;
     console.log(20);
   }
   demo();
   ```

6. Which are valid ways to define functions?
   - Arrow function
   - Function expression
   - Function declaration

7. What is the output?
   ```javascript
   const double = (num) => {
     const result = num * 2;
     return result;
   };
   console.log(double(6));
   ```

8. Calling a function with parentheses immediately invokes it. True or False?

9. What is the output?
   ```javascript
   function add(a, b) {
     console.log(a + b);
   }

   const result = add(4, 5);
   console.log(result);
   ```

10. Which correctly passes a callback named `welcome` to `processUser`?

## Quiz Results

| Round | Score |
|---|---:|
| Round 1 | 7/10 |
| Round 2 | 8/10 |
| **Total** | **15/20** |

## Day 07 Revision

- Function declarations
- Parameters and arguments
- Return statements
- Function expressions
- Arrow functions
- Callback functions
- Practical function problems

## Progress

- Completed: Day 07
- Total: 30 Days
- Progress: 7/30

**Next Day:** Scope, Hoisting & Temporal Dead Zone

#JavaScript #JavaScriptFunctions #Callbacks #ArrowFunctions #FrontendDevelopment #InterviewPreparation
