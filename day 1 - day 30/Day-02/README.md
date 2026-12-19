
# Day 02 – JavaScript String Interview Preparation

## Overview

Today I practiced JavaScript string manipulation and solved 6 important string-based coding problems using `for` loops, conditional statements, string methods, and objects.

I also learned how to reverse strings, check palindromes, count vowels and consonants, calculate character frequency, and remove duplicate characters.

## Topics Covered

1. What is a String in JavaScript?
2. String Indexing
3. String `length` Property
4. Accessing Characters Using Indexes
5. Reversing a String
6. Palindrome Checking
7. Counting Vowels
8. Counting Consonants
9. Character Frequency Using Objects
10. Removing Duplicate Characters
11. String Methods:
    - `includes()`
12. Loops and Conditional Statements

---

## Coding Problems Solved

### 1. Reverse a String

Reverse a string using a `for` loop by starting from the last character and building a new string.

```javascript
let str = "javascript";
let reverse = "";

for (let i = str.length - 1; i >= 0; i--) {
  reverse = reverse + str[i];
}

console.log("Reverse:", reverse);
```

**Output:**
```text
Reverse: tpircsavaj
```

**Real-World Use Case:**

Reversing text for string-processing tasks, text manipulation, and coding challenges.

### 2. Check Whether a String Is a Palindrome

A palindrome is a word that reads the same forward and backward.

Examples: `madam`, `level`, `radar`.

```javascript
let str = "madam";
let palindrome = "";

for (let i = str.length - 1; i >= 0; i--) {
  palindrome = palindrome + str[i];
}

if (str === palindrome) {
  console.log("Palindrome");
} else {
  console.log("Not a Palindrome");
}
```

**Output:**
```text
Palindrome
```

**Real-World Use Case:**

Checking whether user-entered text follows a particular pattern in text-processing applications.

### 3. Count Vowels in a String

Count the total number of vowels (`a`, `e`, `i`, `o`, `u`) in a string.

```javascript
let str = "javascript";
let vowelCount = 0;

for (let i = 0; i < str.length; i++) {
  if (
    str[i] === "a" ||
    str[i] === "e" ||
    str[i] === "i" ||
    str[i] === "o" ||
    str[i] === "u"
  ) {
    vowelCount++;
  }
}

console.log("Vowel Count:", vowelCount);
```

**Output:**
```text
Vowel Count: 3
```

**Real-World Use Case:**

Text analysis, language exercises, and basic word-processing applications.

### 4. Count Consonants in a String

Count characters that are not vowels.

```javascript
let str = "javascript";
let consonantCount = 0;

for (let i = 0; i < str.length; i++) {
  if (
    str[i] !== "a" &&
    str[i] !== "e" &&
    str[i] !== "i" &&
    str[i] !== "o" &&
    str[i] !== "u"
  ) {
    consonantCount++;
  }
}

console.log("Consonant Count:", consonantCount);
```

**Output:**
```text
Consonant Count: 7
```

**Note:** This solution assumes the input contains only lowercase alphabetic characters. Spaces, digits, and special characters would also be counted as consonants.

**Real-World Use Case:**

Analyzing words and characters in text-processing applications.

### 5. Count Character Frequency

Count how many times each character appears in a string using an object.

```javascript
let str = "hello";
let frequency = {};

for (let i = 0; i < str.length; i++) {
  let char = str[i];

  if (frequency[char]) {
    frequency[char]++;
  } else {
    frequency[char] = 1;
  }
}

console.log("Character Frequency:", frequency);
```

**Output:**
```text
{
  h: 1,
  e: 1,
  l: 2,
  o: 1
}
```

**Real-World Use Case:**

Counting repeated characters, analyzing text, and building frequency-based data structures.

### 6. Remove Duplicate Characters from a String

Create a new string containing only unique characters using `includes()`.

```javascript
let str = "programming";
let uniqueChars = "";

for (let i = 0; i < str.length; i++) {
  let char = str[i];

  if (!uniqueChars.includes(char)) {
    uniqueChars = uniqueChars + char;
  }
}

console.log("Unique Characters:", uniqueChars);
```

**Output:**
```text
Unique Characters: progamin
```

**Real-World Use Case:**

Removing repeated characters from text and processing unique values.

---

## Important JavaScript String Concepts

| Concept | Description |
|---|---|
| `length` | Returns the number of characters |
| `str[i]` | Accesses a character using its index |
| `includes()` | Checks whether a string contains a character or substring |
| `===` | Compares two values |
| `!` | Logical NOT operator |
| `++` | Increments a counter |
| `{}` | Creates an object for storing frequency counts |

### Important Note

JavaScript strings are immutable. This means individual characters cannot be changed directly. Instead, create a new string when modifying or reversing text.

---

## Technologies Used

- JavaScript
- VS Code
- Node.js
- Git & GitHub

## Key Learning Outcomes

- Understand JavaScript strings and indexing.
- Access characters using indexes.
- Reverse strings using loops.
- Check whether a word is a palindrome.
- Count vowels and consonants.
- Calculate character frequency using objects.
- Remove duplicate characters.
- Use `includes()` for checking characters.
- Improve logical thinking and string manipulation skills.

---

## Interview Preparation

1. What is a string in JavaScript?
2. Are JavaScript strings mutable or immutable?
3. How do you reverse a string without using built-in reverse methods?
4. What is a palindrome?
5. How do you count vowels in a string?
6. How do you count consonants in a string?
7. How can you count the frequency of each character?
8. How do you remove duplicate characters from a string?
9. What does the `includes()` method return?
10. How can you access a character from a string using its index?

---

## Day 02 – JavaScript Revision Quiz

### Q1. Reverse a String

**Input:**
```javascript
"javascript"
```

**Expected Output:**
```text
tpircsavaj
```

**Answer:**

Use a loop starting from the last character and build a new reversed string.

### Q2. Check Whether a String Is a Palindrome

**Input:**
```javascript
"madam"
```

**Expected Output:**
```text
Palindrome
```

**Answer:**

Reverse the string and compare it with the original string.

### Q3. Count Vowels in a String

**Input:**
```javascript
"javascript"
```

**Expected Output:**
```text
3
```

**Answer:**

Check each character against `a`, `e`, `i`, `o`, and `u`. Increase the count when a vowel is found.

### Q4. Count Consonants in a String

**Input:**
```javascript
"javascript"
```

**Expected Output:**
```text
7
```

**Answer:**

Check each character and count it if it is not a vowel. This assumes alphabetic input.

### Q5. Count Character Frequency

**Input:**
```javascript
"hello"
```

**Expected Output:**
```javascript
{
  h: 1,
  e: 1,
  l: 2,
  o: 1
}
```

**Answer:**

Use an object to store character counts. Increase the count if the character exists; otherwise, initialize it to 1.

### Q6. Remove Duplicate Characters

**Input:**
```javascript
"programming"
```

**Expected Output:**
```text
progamin
```

**Answer:**

Build a new string and add a character only if it is not already included.

---

## Quiz Result

- Total Problems: 6
- Completed Problems: _____ / 6
- Topics to Revise: _____

## Day 02 Revision

**Topics:** Strings, indexing, length, reversing strings, palindrome checking, vowels, consonants, character frequency, objects, and `includes()`.

## Progress

- [x] Day 01 – JavaScript Array Interview Preparation
- [x] Day 02 – JavaScript String Interview Preparation
- [ ] Day 03 – Upcoming Topics

**Completed: 2 / 30 Days**

## Next

Day 03 – Continue JavaScript Interview Preparation with the next set of coding problems.

---

#JavaScript #JavaScriptStrings #StringManipulation #CodingPractice #InterviewPreparation #Day02
