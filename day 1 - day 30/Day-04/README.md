
# Day 04 – JavaScript Array and String Interview Preparation

## Overview

Today I practiced intermediate JavaScript problem-solving techniques and solved 7 coding problems using arrays, strings, loops, conditional statements, and objects.

I also practiced removing duplicate elements, finding the second-smallest distinct number, finding missing numbers, identifying common elements, reversing words, finding repeated characters, and checking digit-only strings.

## Topics Covered

1. Removing Duplicate Elements from Arrays
2. Finding the Second-Smallest Distinct Number
3. Finding Missing Numbers
4. Finding Common Elements Between Arrays
5. Reversing Each Word in a Sentence
6. Finding the Most Repeated Character
7. Checking Whether a String Contains Only Digits
8. Array Methods:
   - `includes()`
   - `push()`
9. String Methods:
   - `split()`
   - `join()`
10. Object-Based Character Frequency
11. Nested Loops
12. `break` Statement
13. `Infinity`

---

## Coding Problems Solved

### 1. Remove Duplicate Elements from an Array

Remove duplicate values while preserving their original order.

```javascript
let numbers = [1, 2, 3, 2, 4, 1, 5];
let uniqueNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  if (!uniqueNumbers.includes(numbers[i])) {
    uniqueNumbers.push(numbers[i]);
  }
}

console.log("Unique Elements:", uniqueNumbers);
```

**Output:**
```text
Unique Elements: [1, 2, 3, 4, 5]
```

**Explanation:**
- `includes()` checks whether a value already exists.
- `!` reverses the boolean result.
- `push()` adds a new unique value.

**Real-World Use Case:**

Removing duplicate product IDs, user IDs, or categories from a list.

### 2. Find the Second-Smallest Distinct Number

Find the second-smallest unique number without sorting the array.

```javascript
let numbers = [10, 5, 20, 8, 5, 3];

let smallest = Infinity;
let secondSmallest = Infinity;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] < smallest) {
    secondSmallest = smallest;
    smallest = numbers[i];
  } else if (
    numbers[i] < secondSmallest &&
    numbers[i] !== smallest
  ) {
    secondSmallest = numbers[i];
  }
}

console.log("Second Smallest:", secondSmallest);
```

**Output:**
```text
Second Smallest: 5
```

**Explanation:**
- `Infinity` initializes the variables with a value greater than any finite number.
- `smallest` stores the smallest number.
- `secondSmallest` stores the second-smallest distinct number.
- Duplicate smallest values are ignored.

**Real-World Use Case:**

Finding the second-lowest product price or second-lowest examination score.

### 3. Find the Missing Number from 1 to N

Find the missing number using the mathematical sum formula.

Formula:

`n * (n + 1) / 2`

```javascript
let numbers = [1, 2, 3, 5, 6];
let n = 6;

let total = n * (n + 1) / 2;
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}

let missingNumber = total - sum;

console.log("Missing Number:", missingNumber);
```

**Output:**
```text
Missing Number: 4
```

**Explanation:**
- Calculate the expected sum from 1 to N.
- Calculate the actual array sum.
- Subtract the actual sum from the expected sum.

**Real-World Use Case:**

Detecting missing sequence numbers in records or identifying missing IDs.

**Note:** This approach assumes numbers are unique, belong to the range 1 to N, and exactly one number is missing.

### 4. Find Common Elements Between Two Arrays

Find values that exist in both arrays without adding duplicates to the result.

```javascript
let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];

let common = [];

for (let i = 0; i < arr1.length; i++) {
  if (
    arr2.includes(arr1[i]) &&
    !common.includes(arr1[i])
  ) {
    common.push(arr1[i]);
  }
}

console.log("Common Elements:", common);
```

**Output:**
```text
Common Elements: [3, 4, 5]
```

**Explanation:**
- `includes()` checks whether the second array contains an element.
- The second `includes()` prevents duplicate results.
- `push()` stores common values.

**Real-World Use Case:**

Finding common users, shared interests, or products available in two stores.

### 5. Reverse Each Word in a Sentence

Reverse every word individually while maintaining the original word order.

```javascript
let str = "hello world";
let words = str.split(" ");
let reversedWords = [];

for (let i = 0; i < words.length; i++) {
  let reversed = "";

  for (let j = words[i].length - 1; j >= 0; j--) {
    reversed = reversed + words[i][j];
  }

  reversedWords.push(reversed);
}

console.log("Reverse Each Word:", reversedWords.join(" "));
```

**Output:**
```text
Reverse Each Word: olleh dlrow
```

**Explanation:**
- The outer loop visits every word.
- The inner loop reverses each individual word.
- `join(" ")` combines the reversed words.

**Real-World Use Case:**

String manipulation exercises and text-processing challenges.

### 6. Find the Most Repeated Character

Find the character that appears most frequently in a string.

```javascript
let str = "programming";
let frequency = {};
let maxCount = 0;
let mostRepeated = "";

for (let i = 0; i < str.length; i++) {
  let char = str[i];

  if (frequency[char]) {
    frequency[char]++;
  } else {
    frequency[char] = 1;
  }

  if (frequency[char] > maxCount) {
    maxCount = frequency[char];
    mostRepeated = char;
  }
}

console.log("Most Repeated Character:", mostRepeated);
console.log("Count:", maxCount);
```

**Output:**
```text
Most Repeated Character: r
Count: 2
```

**Explanation:**
- Store character counts inside an object.
- Update the frequency of every character.
- Compare the frequency with `maxCount`.
- Store the character with the highest count.

**Real-World Use Case:**

Finding the most frequently used character in text analysis.

### 7. Check Whether a String Contains Only Digits

Check whether every character in a string is between 0 and 9.

```javascript
let str = "12345";
let onlyDigits = str.length > 0;

for (let i = 0; i < str.length; i++) {
  if (str[i] < "0" || str[i] > "9") {
    onlyDigits = false;
    break;
  }
}

if (onlyDigits) {
  console.log("Contains Only Digits: Yes");
} else {
  console.log("Contains Only Digits: No");
}
```

**Output:**
```text
Contains Only Digits: Yes
```

**Explanation:**
- Check each character against the range `"0"` to `"9"`.
- If a character falls outside the range, set the result to false.
- `break` stops the loop immediately.

**Real-World Use Case:**

Validating numeric-only inputs such as OTPs, PINs, and numeric codes. Production validation should also enforce the required length and other rules.

---

## Important JavaScript Concepts

| Concept | Description |
|---|---|
| `includes()` | Checks whether an element exists |
| `push()` | Adds an element to an array |
| `split()` | Converts a string into an array |
| `join()` | Converts an array into a string |
| `Infinity` | Represents positive infinity |
| `break` | Stops the current loop |
| Nested loops | A loop inside another loop |
| Frequency object | Stores occurrence counts |

## Technologies Used

- JavaScript
- VS Code
- Node.js
- Git & GitHub

## Key Learning Outcomes

- Remove duplicate array elements.
- Find the second-smallest distinct number.
- Find a missing number using a mathematical formula.
- Find common elements between arrays.
- Reverse every word in a sentence.
- Find the most repeated character.
- Validate whether a string contains only digits.
- Understand nested loops and conditional statements.
- Improve intermediate problem-solving skills.

---

## Interview Preparation

1. How do you remove duplicate elements from an array?
2. How do you find the second-smallest distinct number?
3. How does the formula `n * (n + 1) / 2` work?
4. How do you find a missing number in an array?
5. How do you find common elements between two arrays?
6. What is the purpose of nested loops?
7. How do you find the most repeated character?
8. What does `Infinity` represent in JavaScript?
9. What is the difference between `break` and `continue`?
10. How do you check whether a string contains only digits?

---

## Day 04 – Intermediate JavaScript Quiz

### Q1. Which method can help remove duplicate values from an array when used with Set?

- A. Map
- B. Set
- C. Reduce only
- D. Join

**Answer:** B. Set

### Q2. What is the second-smallest distinct number in `[5, 2, 8, 2, 4]`?

- A. 2
- B. 4
- C. 5
- D. 8

**Answer:** B. 4

### Q3. What is the sum of numbers from 1 to 5?

- A. 10
- B. 15
- C. 20
- D. 25

**Answer:** B. 15

### Q4. Which method checks whether an array contains a particular value?

- A. includes()
- B. slice()
- C. join()
- D. reverse()

**Answer:** A. `includes()`

### Q5. What is the output?

```javascript
console.log("hello".indexOf("z"));
```

- A. 0
- B. 1
- C. -1
- D. undefined

**Answer:** C. -1

### Q6. What is the purpose of a frequency object?

- A. To store character counts
- B. To reverse an array
- C. To sort numbers
- D. To remove spaces

**Answer:** A. To store character counts.

### Q7. Which loop condition visits every character in a string without going out of bounds?

- A. i <= str.length
- B. i < str.length
- C. i > str.length
- D. i = str.length

**Answer:** B. `i < str.length`

### Q8. What does break do inside a loop?

- A. Skips only the current iteration
- B. Stops the loop
- C. Restarts the loop
- D. Adds an element

**Answer:** B. Stops the loop.

### Q9. Which comparison checks whether a string contains only digits from 0 to 9?

- A. char >= "0" && char <= "9"
- B. char === "0" || char === "9"
- C. char > "9"
- D. char < "0"

**Answer:** A. `char >= "0" && char <= "9"`

### Q10. When reversing each word in a sentence, the inner loop should work on:

- A. The entire sentence only
- B. Each individual word
- C. Only the first character
- D. The number of words

**Answer:** B. Each individual word.

---

## Quiz Result

- Total Questions: 10
- Recorded Round 1 Score: 7/10
- Round 2 Score: _____ / 10
- Topics to Revise: _____

## Day 04 Revision

**Topics:** Remove duplicates, second-smallest distinct number, missing number, common elements, reverse each word, most repeated character, and digit-only string checking.

## Progress

- [x] Day 01 – JavaScript Array Interview Preparation
- [x] Day 02 – JavaScript String Interview Preparation
- [x] Day 03 – JavaScript String Interview Preparation
- [x] Day 04 – Intermediate JavaScript Problem Solving
- [ ] Day 05 – JavaScript Array Methods

**Completed: 4 / 30 Days**

## Next

Day 05 – JavaScript Array Methods: `map()`, `filter()`, `reduce()`, `find()`, `some()`, `every()`, and `forEach()`.

---

#JavaScript #ArrayMethods #StringManipulation #CodingPractice #InterviewPreparation #Day04
