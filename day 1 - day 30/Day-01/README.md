
# Day 01 – JavaScript Array Interview Preparation

## Overview

Today I practiced JavaScript arrays and solved 5 important array-based coding problems using `for` loops and conditional statements.

I also revised array properties, array methods, indexing, and basic problem-solving techniques through a 10-question JavaScript interview quiz.

## Topics Covered

1. What is an Array in JavaScript?
2. Array Indexing
3. Array `length` Property
4. Accessing Array Elements
5. Using `for` Loops with Arrays
6. Calculating the Sum of Array Elements
7. Finding the Largest Number
8. Finding the Smallest Number
9. Finding the Second-Largest Distinct Number
10. Separating Even and Odd Numbers
11. Array Methods:
    - `push()`
    - `pop()`
    - `shift()`
    - `includes()`
12. Modulus Operator (`%`)

---

## Coding Problems Solved

### 1. Find the Sum of Array Elements

Calculate the total of all numbers in an array using a `for` loop.

```javascript
let numbers = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}

console.log("Sum:", sum);
```

**Output:**
```text
Sum: 150
```

**Real-World Use Case:**

Calculating the total price of products in a shopping cart.

### 2. Find the Largest Number

Find the highest number in an array by comparing each element.

```javascript
let numbers = [12, 45, 7, 89, 23, 56];
let largest = numbers[0];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

console.log("Largest:", largest);
```

**Output:**
```text
Largest: 89
```

**Real-World Use Case:**

Finding the highest salary among employees.

### 3. Find the Smallest Number

Find the lowest number in an array.

```javascript
let numbers = [34, 12, 56, 7, 89, 3];
let smallest = numbers[0];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] < smallest) {
    smallest = numbers[i];
  }
}

console.log("Smallest:", smallest);
```

**Output:**
```text
Smallest: 3
```

**Real-World Use Case:**

Finding the lowest product price from a list of products.

### 4. Find the Second-Largest Distinct Number

Find the second-largest unique number in an array using two variables.

```javascript
let numbers = [10, 25, 45, 30, 45, 20];

let firstLargest = -Infinity;
let secondLargest = -Infinity;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > firstLargest) {
    secondLargest = firstLargest;
    firstLargest = numbers[i];
  } else if (
    numbers[i] > secondLargest &&
    numbers[i] !== firstLargest
  ) {
    secondLargest = numbers[i];
  }
}

console.log("Second Largest:", secondLargest);
```

**Output:**
```text
Second Largest: 30
```

**Real-World Use Case:**

Finding the second-highest employee salary or second-highest examination score.

### 5. Separate Even and Odd Numbers

Use the modulus operator (`%`) to separate even and odd numbers into two arrays.

```javascript
let numbers = [10, 15, 20, 25, 30, 35];

let even = [];
let odd = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    even.push(numbers[i]);
  } else {
    odd.push(numbers[i]);
  }
}

console.log("Even:", even);
console.log("Odd:", odd);
```

**Output:**
```text
Even: [10, 20, 30]
Odd: [15, 25, 35]
```

**Real-World Use Case:**

Separating records into different groups based on numeric conditions.

---

## JavaScript Array Methods

| Method / Property | Description |
|---|---|
| `length` | Returns the number of elements |
| `push()` | Adds an element at the end |
| `pop()` | Removes the last element |
| `shift()` | Removes the first element |
| `includes()` | Checks whether an element exists |
| `indexOf()` | Returns the index of an element |

## Technologies Used

- JavaScript
- VS Code
- Node.js
- Git & GitHub

## Key Learning Outcomes

- Understand JavaScript arrays and indexing.
- Access array elements using indexes.
- Use the `length` property.
- Iterate through arrays using `for` loops.
- Calculate the sum of array elements.
- Find the largest and smallest numbers.
- Find the second-largest distinct number.
- Separate even and odd numbers.
- Use basic JavaScript array methods.
- Improve logical thinking and problem-solving skills.

---

## Interview Preparation

1. What is an array in JavaScript?
2. What is array indexing?
3. What does the `length` property return?
4. What is the difference between `push()` and `pop()`?
5. What is the difference between `shift()` and `unshift()`?
6. How do you find the largest number in an array?
7. How do you find the smallest number in an array?
8. How do you find the second-largest distinct number?
9. What is the purpose of the modulus (`%`) operator?
10. How can you separate even and odd numbers from an array?

---

## Day 01 – JavaScript Array Quiz

### Q1. Which property gives the number of elements in an array?

- A. size
- B. length
- C. count
- D. total

**Answer:** B. `length`

### Q2. What is the output?

```javascript
const numbers = [10, 20, 30];
console.log(numbers[1]);
```

- A. 10
- B. 20
- C. 30
- D. undefined

**Answer:** B. 20

### Q3. Which method adds an element to the end of an array?

- A. pop()
- B. shift()
- C. push()
- D. unshift()

**Answer:** C. `push()`

### Q4. What does pop() do?

- A. Removes the first element
- B. Removes the last element
- C. Adds an element
- D. Sorts the array

**Answer:** B. Removes the last element.

### Q5. What is the output?

```javascript
const numbers = [5, 10, 15];
numbers.push(20);
console.log(numbers.length);
```

- A. 3
- B. 4
- C. 5
- D. 20

**Answer:** B. 4

### Q6. Which operator checks whether a number is even?

- A. %
- B. +
- C. /
- D. **

**Answer:** A. `%`

### Q7. What is the output?

```javascript
const numbers = [2, 4, 6];
console.log(numbers[0]);
```

- A. 2
- B. 4
- C. 6
- D. 0

**Answer:** A. 2

### Q8. Which method removes the first element?

- A. pop()
- B. shift()
- C. push()
- D. includes()

**Answer:** B. `shift()`

### Q9. What is the output?

```javascript
const numbers = [10, 20, 30];
console.log(numbers.includes(20));
```

- A. 20
- B. 1
- C. true
- D. false

**Answer:** C. true

### Q10. Which loop is commonly used to visit every array element?

- A. for loop
- B. switch
- C. if statement
- D. break statement

**Answer:** A. `for` loop

---

## Quiz Result

- Total Questions: 10
- Correct Answers: _____ / 10
- Score: _____%
- Topics to Revise: _____

## Day 01 Revision

**Topics:** Arrays, indexing, length, loops, push, pop, shift, includes, largest number, smallest number, second-largest number, even and odd numbers.

## Progress

- [x] Day 01 – JavaScript Array Interview Preparation
- [ ] Day 02 – Upcoming Topics

**Completed: 1 / 30 Days**

## Next

Day 02 – Continue JavaScript Interview Preparation with the next set of coding problems.

---

#JavaScript #JavaScriptArrays #CodingPractice #InterviewPreparation #Day01 #100DaysOfCode
