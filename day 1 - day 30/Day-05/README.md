
# Day 05 – JavaScript Array Methods

## Overview

Today I learned and practiced 7 important JavaScript array methods: `map()`, `filter()`, `reduce()`, `find()`, `some()`, `every()`, and `forEach()`.

I also solved 7 practical coding problems to understand how these methods work with arrays, callback functions, conditions, and calculations.

## Topics Covered

1. `map()`
2. `filter()`
3. `reduce()`
4. `find()`
5. `some()`
6. `every()`
7. `forEach()`
8. Callback Functions
9. Arrow Functions
10. Conditional Statements
11. Array Iteration
12. Array Transformation and Filtering

---

## Array Methods Explained

### 1. map()

`map()` creates a new array by transforming every element of the original array.

**Example: Double Every Number**

```javascript
let numbers = [1, 2, 3, 4, 5];

let double = numbers.map((num) => {
  return num * 2;
});

console.log("Double Numbers:", double);
```

**Output:**
```text
Double Numbers: [2, 4, 6, 8, 10]
```

**Explanation:**

- `map()` visits every element.
- The callback multiplies each number by 2.
- A new transformed array is returned.
- The original array remains unchanged.

**Real-World Use Case:**

Displaying product prices with discounts or converting API data into UI-friendly objects.

### 2. filter()

`filter()` creates a new array containing only elements that satisfy a condition.

**Example: Find Even Numbers**

```javascript
let numbers = [10, 15, 20, 25, 30];

let evenNum = numbers.filter((num) => {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
});

console.log("Even Numbers:", evenNum);
```

**Output:**
```text
Even Numbers: [10, 20, 30]
```

**Explanation:**

- `filter()` checks every element.
- If the callback returns true, the element is included.
- If false, the element is excluded.
- A new filtered array is returned.

**Real-World Use Case:**

Filtering products by price, displaying active users, or finding available items.

### 3. reduce()

`reduce()` processes array elements and combines them into a single accumulated result.

**Example: Find the Sum**

```javascript
let numbers = [10, 20, 30, 40];

let sum = numbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);

console.log("Sum:", sum);
```

**Output:**
```text
Sum: 100
```

**Explanation:**

- `accumulator` stores the running result.
- `currentValue` represents the current element.
- `0` is the initial accumulator value.
- The final accumulated result is returned.

**Real-World Use Case:**

Calculating shopping cart totals, order amounts, and total sales.

### 4. find()

`find()` returns the first element that satisfies a condition.

**Example: Find the First Number Greater Than 50**

```javascript
let numbers = [10, 25, 60, 80, 100];

let greaterNum = numbers.find((num) => {
  if (num > 50) {
    return true;
  } else {
    return false;
  }
});

console.log("First Number Greater Than 50:", greaterNum);
```

**Output:**
```text
First Number Greater Than 50: 60
```

**Explanation:**

- `find()` checks elements in order.
- It returns the first matching element.
- It stops searching after finding a match.
- If no element matches, it returns `undefined`.

**Real-World Use Case:**

Finding a particular user by ID or locating a product by its identifier.

### 5. some()

`some()` checks whether at least one array element satisfies a condition.

**Example: Check Whether Any Number Is Even**

```javascript
let numbers = [1, 3, 5, 8];

let oneNumIsEven = numbers.some((num) => {
  if (num % 2 === 0) {
    return true;
  }
});

console.log("Is Any Number Even?", oneNumIsEven);
```

**Output:**
```text
Is Any Number Even? true
```

**Explanation:**

- `some()` checks the array elements.
- Returns `true` if at least one element matches.
- Returns `false` if no element matches.
- Stops after finding a matching element.

**Real-World Use Case:**

Checking whether a shopping cart contains at least one unavailable product.

### 6. every()

`every()` checks whether all array elements satisfy a condition.

**Example: Check Whether All Numbers Are Positive**

```javascript
let numbers = [2, 4, 6, 8];

let positiveNum = numbers.every((num) => {
  if (num > 0) {
    return true;
  } else {
    return false;
  }
});

console.log("Are All Numbers Positive?", positiveNum);
```

**Output:**
```text
Are All Numbers Positive? true
```

**Explanation:**

- `every()` checks each element.
- Returns `true` only if all elements match.
- Returns `false` if at least one element fails.
- Stops after finding a failing element.

**Real-World Use Case:**

Checking whether all required form fields are valid before submitting a form.

### 7. forEach()

`forEach()` executes a callback function once for every array element.

**Example: Print Every Programming Language**

```javascript
let languages = ["JavaScript", "React", "HTML", "CSS"];

languages.forEach((language) => {
  console.log("Language:", language);
});
```

**Output:**
```text
Language: JavaScript
Language: React
Language: HTML
Language: CSS
```

**Explanation:**

- `forEach()` visits every array element.
- Executes the callback for each element.
- It does not create or return a transformed array.
- Its return value is `undefined`.

**Real-World Use Case:**

Displaying notifications, logging records, or performing an action for each item.

---

## Important Differences Between Array Methods

| Method | Purpose | Return Value |
|---|---|---|
| `map()` | Transform every element | New array |
| `filter()` | Select matching elements | New array |
| `reduce()` | Accumulate values | Single result |
| `find()` | Find first matching element | Element or undefined |
| `some()` | Check if at least one matches | Boolean |
| `every()` | Check if all match | Boolean |
| `forEach()` | Execute an action for each element | undefined |

## Technologies Used

- JavaScript
- VS Code
- Node.js
- Git & GitHub

## Key Learning Outcomes

- Understand seven important JavaScript array methods.
- Transform arrays using `map()`.
- Filter arrays using `filter()`.
- Calculate totals using `reduce()`.
- Find matching elements using `find()`.
- Check conditions using `some()` and `every()`.
- Iterate through arrays using `forEach()`.
- Understand callback functions and arrow functions.
- Choose the correct array method for different requirements.

---

## Interview Preparation

1. What is the difference between `map()` and `forEach()`?
2. What does `filter()` return?
3. What is the purpose of `reduce()`?
4. What is the difference between `find()` and `filter()`?
5. What does `some()` check?
6. What does `every()` check?
7. What does `forEach()` return?
8. Does `map()` modify the original array?
9. What is an accumulator in `reduce()`?
10. Which method is suitable for calculating the total of an array?

---

## Day 05 – JavaScript Array Methods Quiz

### Q1. Which method creates a new array by transforming every element?

- A. filter()
- B. map()
- C. find()
- D. forEach()

**Answer:** B. `map()`

### Q2. What is the output?

```javascript
const numbers = [2, 4, 6];
const result = numbers.map(num => num * 2);
console.log(result);
```

- A. [2, 4, 6]
- B. [4, 8, 12]
- C. [2, 8, 18]
- D. undefined

**Answer:** B. `[4, 8, 12]`

### Q3. Which method returns a new array containing only elements that pass a condition?

- A. map()
- B. reduce()
- C. filter()
- D. find()

**Answer:** C. `filter()`

### Q4. What does reduce() commonly produce?

- A. One accumulated result
- B. A boolean only
- C. The first matching element
- D. An unchanged array

**Answer:** A. One accumulated result.

### Q5. What is the output?

```javascript
const numbers = [10, 20, 30];
const result = numbers.find(num => num > 15);
console.log(result);
```

- A. 10
- B. 20
- C. 30
- D. [20, 30]

**Answer:** B. 20

### Q6. What does some() return?

- A. A new array
- B. A number
- C. A boolean
- D. An object

**Answer:** C. A boolean.

### Q7. What does every() check?

- A. Whether at least one element matches
- B. Whether all elements pass a condition
- C. Whether the array is empty
- D. Whether elements are strings

**Answer:** B. Whether all elements pass a condition.

### Q8. What does forEach() return?

- A. A new array
- B. The first element
- C. undefined
- D. true

**Answer:** C. `undefined`

### Q9. Which method is best for calculating the total of all numbers in an array?

- A. reduce()
- B. find()
- C. some()
- D. includes()

**Answer:** A. `reduce()`

### Q10. Which method is best for checking whether at least one number is even?

- A. every()
- B. some()
- C. map()
- D. forEach()

**Answer:** B. `some()`

---

## Quiz Result

- Total Questions: 10
- Recorded Quiz Score: 9/10
- Topics to Revise: `find()` returns the first matching element.

## Day 05 Revision

**Topics:** `map()`, `filter()`, `reduce()`, `find()`, `some()`, `every()`, and `forEach()`.

**Important Revision:** `find()` returns only the first matching element, whereas `filter()` returns all matching elements in a new array.

## Progress

- [x] Day 01 – JavaScript Array Interview Preparation
- [x] Day 02 – JavaScript String Interview Preparation
- [x] Day 03 – JavaScript String Interview Preparation
- [x] Day 04 – Intermediate JavaScript Problem Solving
- [x] Day 05 – JavaScript Array Methods
- [ ] Day 06 – Upcoming Topics

**Completed: 5 / 30 Days**

## Next

Day 06 – Continue JavaScript Interview Preparation with the next set of coding problems.

---

#JavaScript #ArrayMethods #Map #Filter #Reduce #CodingPractice #InterviewPreparation #Day05
