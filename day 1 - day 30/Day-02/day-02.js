
// ==========================================
// DAY 02 - JAVASCRIPT INTERVIEW PREPARATION
// ==========================================


// Q1. Reverse a string

let str1 = "javascript";
let reverse = "";

for(let i = str1.length - 1; i >= 0; i--){
  reverse = reverse + str1[i];
}

console.log("Q1. Reverse:", reverse);


// Q2. Check whether a string is a palindrome

let str2 = "madam";
let palindrome = "";

for(let i = str2.length - 1; i >= 0; i--){
  palindrome = palindrome + str2[i];
}

if(str2 === palindrome){
  console.log("Q2. Palindrome");
}else{
  console.log("Q2. Not a Palindrome");
}


// Q3. Count vowels in a string

let str3 = "javascript";
let vowelCount = 0;

for(let i = 0; i < str3.length; i++){
  if(
    str3[i] === 'a' ||
    str3[i] === 'e' ||
    str3[i] === 'i' ||
    str3[i] === 'o' ||
    str3[i] === 'u'
  ){
    vowelCount++;
  }
}

console.log("Q3. Vowel Count:", vowelCount);


// Q4. Count consonants in a string

let str4 = "javascript";
let consonantCount = 0;

for(let i = 0; i < str4.length; i++){
  if(
    str4[i] !== 'a' &&
    str4[i] !== 'e' &&
    str4[i] !== 'i' &&
    str4[i] !== 'o' &&
    str4[i] !== 'u'
  ){
    consonantCount++;
  }
}

console.log("Q4. Consonant Count:", consonantCount);


// Q5. Count character frequency

let str5 = "hello";
let frequency = {};

for(let i = 0; i < str5.length; i++){
  let char = str5[i];

  if(frequency[char]){
    frequency[char]++;
  }else{
    frequency[char] = 1;
  }
}

console.log("Q5. Character Frequency:", frequency);


// Q6. Remove duplicate characters from a string

let str6 = "programming";
let uniqueChars = "";

for(let i = 0; i < str6.length; i++){
  let char = str6[i];

  if(!uniqueChars.includes(char)){
    uniqueChars = uniqueChars + char;
  }
}

console.log("Q6. Unique Characters:", uniqueChars);


// ==========================================
// END OF DAY 02
// ==========================================

// output
// Q1. Reverse: tpircsavaj
// Q2. Palindrome
// Q3. Vowel Count: 3
// Q4. Consonant Count: 7
// Q5. Character Frequency: { h: 1, e: 1, l: 2, o: 1 }
// Q6. Unique Characters: progamin


/*
==========================================
DAY 02 - JAVASCRIPT REVISION QUIZ
==========================================

Q1. Reverse a string.

Input: "javascript"

Expected Output: "tpircsavaj"

Answer:
Use a loop starting from the last character
and build a new reversed string.


Q2. Check whether a string is a palindrome.

Input: "madam"

Expected Output: "Palindrome"

Answer:
Reverse the string and compare it
with the original string.


Q3. Count vowels in a string.

Input: "javascript"

Expected Output: 3

Answer:
Check each character against a, e, i, o, u.
Increase the count when a vowel is found.


Q4. Count consonants in a string.

Input: "javascript"

Expected Output: 7

Answer:
Check each character and count it
if it is not a vowel.
Note: This assumes alphabetic input.


Q5. Count character frequency.

Input: "hello"

Expected Output:
{
  h: 1,
  e: 1,
  l: 2,
  o: 1
}

Answer:
Use an object to store character counts.
Increase the count if the character exists;
otherwise, initialize it to 1.


Q6. Remove duplicate characters.

Input: "programming"

Expected Output: "progamin"

Answer:
Build a new string and add a character
only if it is not already included.


==========================================
DAY 02 REVISION COMPLETE
==========================================
*/
