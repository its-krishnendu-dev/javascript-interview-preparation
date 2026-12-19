
# Day 03 – JavaScript String Interview Preparation

## Overview

Today I practiced advanced JavaScript string manipulation and solved 8 important string-based coding problems using loops, conditional statements, string methods, and objects.

I also learned how to find repeating and non-repeating characters, check anagrams, calculate character frequency, find the longest and shortest words, count words, and capitalize every word in a sentence.

## Topics Covered

1. First Non-Repeating Character
2. First Repeating Character
3. Anagram Checking
4. Character Frequency Using Objects
5. Finding the Longest Word
6. Finding the Shortest Word
7. Counting Words in a Sentence
8. Capitalizing the First Letter of Every Word
9. String Methods:
   - `split()`
   - `sort()`
   - `join()`
   - `indexOf()`
   - `lastIndexOf()`
   - `charAt()`
   - `toUpperCase()`
   - `slice()`
   - `trim()`
   - `includes()`

---

## Coding Problems Solved

### 1. Find the First Non-Repeating Character

Find the first character that appears only once in a string.

```javascript
let str = "aabbcde";
let result = "";

for (let i = 0; i < str.length; i++) {
  let char = str[i];

  if (str.indexOf(char) === str.lastIndexOf(char)) {
    result = result + char;
    break;
  }
}

console.log("First Non-Repeating:", result);
```

**Output:**
```text
First Non-Repeating: c
```

**Explanation:**

- `indexOf()` returns the first occurrence of a character.
- `lastIndexOf()` returns the last occurrence.
- If both indexes are equal, the character appears only once.
- `break` stops the loop after finding the first non-repeating character.

**Real-World Use Case:**

Finding the first unique character in text-processing and data-analysis applications.

### 2. Find the First Repeating Character

Find the first character that appears more than once in a string.

```javascript
let str = "abacde";
let result = "";

for (let i = 0; i < str.length; i++) {
  let char = str[i];

  if (str.indexOf(char) !== str.lastIndexOf(char)) {
    result = result + char;
    break;
  }
}

console.log("First Repeating:", result);
```

**Output:**
```text
First Repeating: a
```

**Explanation:**

If `indexOf()` and `lastIndexOf()` return different indexes, the character appears more than once.

**Real-World Use Case:**

Detecting duplicate characters or repeated values in text-based input.

### 3. Check Whether Two Strings Are Anagrams

Anagrams are words that contain the same characters with the same frequencies, regardless of order.

Example: `listen` and `silent`.

```javascript
let str1 = "listen";
let str2 = "silent";

if (str1.length !== str2.length) {
  console.log("Not an Anagram");
} else {
  let result1 = str1.split("").sort().join("");
  let result2 = str2.split("").sort().join("");

  if (result1 === result2) {
    console.log("Anagram");
  } else {
    console.log("Not an Anagram");
  }
}
```

**Output:**
```text
Anagram
```

**Explanation:**

- `split("")` converts a string into an array of characters.
- `sort()` sorts the characters.
- `join("")` converts the array back into a string.
- Compare both sorted strings.

**Real-World Use Case:**

Word games, spelling applications, and text comparison systems.

**Note:** This solution is case-sensitive and does not ignore spaces or punctuation.

### 4. Count Character Frequency

Count how many times each character appears in a string using an object.

```javascript
let str = "banana";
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
  b: 1,
  a: 3,
  n: 2
}
```

**Explanation:**

- Create an empty object.
- Check whether the character already exists.
- Increase its count if it exists.
- Otherwise, initialize its count to 1.

**Real-World Use Case:**

Analyzing repeated characters in text, word statistics, and frequency-based applications.

### 5. Find the Longest Word in a Sentence

Find the word with the greatest number of characters.

```javascript
let str = "I am learning JavaScript programming";
let words = str.split(" ");
let longestWord = "";

for (let i = 0; i < words.length; i++) {
  if (words[i].length > longestWord.length) {
    longestWord = words[i];
  }
}

console.log("Longest Word:", longestWord);
```

**Output:**
```text
Longest Word: programming
```

**Explanation:**

- `split(" ")` separates a sentence into words.
- Compare each word's length.
- Store the longest word found so far.

**Real-World Use Case:**

Finding the longest word in articles, documents, or user-generated content.

### 6. Find the Shortest Word in a Sentence

Find the word with the smallest number of characters.

```javascript
let str = "I love learning JavaScript";
let words = str.split(" ");
let shortestWord = words[0];

for (let i = 0; i < words.length; i++) {
  if (words[i].length < shortestWord.length) {
    shortestWord = words[i];
  }
}

console.log("Shortest Word:", shortestWord);
```

**Output:**
```text
Shortest Word: I
```

**Explanation:**

- Initialize the shortest word with the first word.
- Compare the length of every word.
- Update the shortest word when a smaller word is found.

**Real-World Use Case:**

Analyzing word lengths in text-processing applications.

### 7. Count Words in a Sentence

Count the total number of words using `split()`.

```javascript
let str = "I am learning JavaScript programming";
let words = str.split(" ");

console.log("Total Words:", words.length);
```

**Output:**
```text
Total Words: 5
```

**Explanation:**

- `split(" ")` divides the sentence at spaces.
- `length` returns the number of array elements.

**Real-World Use Case:**

Word counting in blog editors, document applications, and writing platforms.

**Note:** This simple solution assumes single spaces between words. Multiple spaces can create empty array elements.

### 8. Capitalize the First Letter of Every Word

Convert the first character of every word to uppercase.

```javascript
let str = "javascript is a programming language";
let words = str.split(" ");
let result = "";

for (let i = 0; i < words.length; i++) {
  result = result +
    words[i].charAt(0).toUpperCase() +
    words[i].slice(1) + " ";
}

console.log("Capitalized:", result.trim());
```

**Output:**
```text
Capitalized: Javascript Is A Programming Language
```

**Explanation:**

- `charAt(0)` gets the first character.
- `toUpperCase()` converts it to uppercase.
- `slice(1)` gets the remaining characters.
- `trim()` removes extra whitespace from the beginning and end.

**Real-World Use Case:**

Formatting names, headings, titles, and user-entered text.

---

## Important JavaScript String Methods

| Method | Description |
|---|---|
| `split()` | Converts a string into an array |
| `sort()` | Sorts array elements |
| `join()` | Converts an array into a string |
| `indexOf()` | Finds the first occurrence |
| `lastIndexOf()` | Finds the last occurrence |
| `charAt()` | Returns a character at an index |
| `toUpperCase()` | Converts text to uppercase |
| `slice()` | Extracts part of a string |
| `trim()` | Removes whitespace from both ends |
| `includes()` | Checks whether a string contains a value |

## Technologies Used

- JavaScript
- VS Code
- Node.js
- Git & GitHub

## Key Learning Outcomes

- Find the first non-repeating character.
- Find the first repeating character.
- Check whether two strings are anagrams.
- Count character frequency using objects.
- Find the longest and shortest words.
- Count words in a sentence.
- Capitalize the first letter of every word.
- Understand important JavaScript string methods.
- Improve problem-solving and logical thinking skills.

---

## Interview Preparation

1. What is the difference between `indexOf()` and `lastIndexOf()`?
2. How do you find the first non-repeating character?
3. How do you find the first repeating character?
4. What is an anagram?
5. How do `split()`, `sort()`, and `join()` work together?
6. How can you count the frequency of each character?
7. How do you find the longest word in a sentence?
8. How do you find the shortest word in a sentence?
9. What is the difference between `charAt()` and `slice()`?
10. What does the `trim()` method do?

---

## Day 03 – JavaScript String Interview Quiz

### Q1. What does `split("")` do?

- A. Converts a string into an array of characters
- B. Converts a string to uppercase
- C. Removes spaces only
- D. Reverses a string

**Answer:** A. Converts a string into an array of characters.

### Q2. What is the output?

```javascript
const str = "hello";
console.log(str.charAt(1));
```

- A. h
- B. e
- C. l
- D. o

**Answer:** B. e

### Q3. Which method removes whitespace from the beginning and end of a string?

- A. split()
- B. trim()
- C. slice()
- D. includes()

**Answer:** B. `trim()`

### Q4. What does `indexOf()` return when the searched value is not found?

- A. 0
- B. null
- C. -1
- D. undefined

**Answer:** C. -1

### Q5. Which method converts a character to uppercase?

- A. toUpperCase()
- B. toLowerCase()
- C. charAt()
- D. indexOf()

**Answer:** A. `toUpperCase()`

### Q6. What is the output?

```javascript
const words = "I love JavaScript";
console.log(words.split(" ").length);
```

- A. 2
- B. 3
- C. 4
- D. 16

**Answer:** B. 3

### Q7. Which approach helps find the first non-repeating character?

- A. Count each character's frequency
- B. Sort the string only
- C. Remove all vowels
- D. Convert to a number

**Answer:** A. Count each character's frequency.

### Q8. What does `slice(1)` return for `"hello"`?

- A. h
- B. ello
- C. hell
- D. hello

**Answer:** B. ello

### Q9. Which method checks whether a string contains a given substring?

- A. includes()
- B. push()
- C. shift()
- D. reduce()

**Answer:** A. `includes()`

### Q10. An anagram is formed when two words contain the same letters with the same frequencies.

- A. True
- B. False

**Answer:** A. True

---

## Quiz Result

- Total Questions: 10
- Correct Answers: _____ / 10
- Score: _____%
- Topics to Revise: _____

## Day 03 Revision

**Topics:** First repeating character, first non-repeating character, anagram, character frequency, longest word, shortest word, word count, capitalization, and JavaScript string methods.

## Progress

- [x] Day 01 – JavaScript Array Interview Preparation
- [x] Day 02 – JavaScript String Interview Preparation
- [x] Day 03 – JavaScript String Interview Preparation
- [ ] Day 04 – Upcoming Topics

**Completed: 3 / 30 Days**

## Next

Day 04 – Continue JavaScript Interview Preparation with the next set of coding problems.

---

#JavaScript #StringManipulation #JavaScriptInterview #CodingPractice #InterviewPreparation #Day03
