
// ==========================================
// DAY 03 - JAVASCRIPT INTERVIEW PREPARATION
// ==========================================


// Q1. Find the first non-repeating character

let str1 = "aabbcde";
let result1 = "";

for(let i = 0; i < str1.length; i++){
  let char = str1[i];

  if(str1.indexOf(char) === str1.lastIndexOf(char)){
    result1 = result1 + char;
    break;
  }
}

console.log("Q1. First Non-Repeating:", result1);


// Q2. Find the first repeating character

let str2 = "abacde";
let result2 = "";

for(let i = 0; i < str2.length; i++){
  let char = str2[i];

  if(str2.indexOf(char) !== str2.lastIndexOf(char)){
    result2 = result2 + char;
    break;
  }
}

console.log("Q2. First Repeating:", result2);


// Q3. Check whether two strings are anagrams

let str3 = "listen";
let str4 = "silent";

if(str3.length !== str4.length){
  console.log("Q3. Not an Anagram");
}else{
  let result3 = str3.split('').sort().join('');
  let result4 = str4.split('').sort().join('');

  if(result3 === result4){
    console.log("Q3. Anagram");
  }else{
    console.log("Q3. Not an Anagram");
  }
}


// Q4. Count character frequency

let str5 = "banana";
let frequency = {};

for(let i = 0; i < str5.length; i++){
  let char = str5[i];

  if(frequency[char]){
    frequency[char]++;
  }else{
    frequency[char] = 1;
  }
}

console.log("Q4. Character Frequency:", frequency);


// Q5. Find the longest word in a sentence

let str6 = "I am learning JavaScript programming";
let words1 = str6.split(' ');
let longestWord = "";

for(let i = 0; i < words1.length; i++){
  if(words1[i].length > longestWord.length){
    longestWord = words1[i];
  }
}

console.log("Q5. Longest Word:", longestWord);


// Q6. Find the shortest word in a sentence

let str7 = "I love learning JavaScript";
let words2 = str7.split(' ');
let shortestWord = words2[0];

for(let i = 0; i < words2.length; i++){
  if(words2[i].length < shortestWord.length){
    shortestWord = words2[i];
  }
}

console.log("Q6. Shortest Word:", shortestWord);


// Q7. Count words in a sentence

let str8 = "I am learning JavaScript programming";
let words3 = str8.split(' ');

console.log("Q7. Total Words:", words3.length);


// Q8. Capitalize the first letter of every word

let str9 = "javascript is a programming language";
let words4 = str9.split(' ');
let result5 = "";

for(let i = 0; i < words4.length; i++){
  result5 = result5 +
    words4[i].charAt(0).toUpperCase() +
    words4[i].slice(1) + " ";
}

console.log("Q8. Capitalized:", result5.trim());


// ==========================================
// END OF DAY 03
// ==========================================

// output
// Q1. First Non-Repeating: c
// Q2. First Repeating: a
// Q3. Anagram
// Q4. Character Frequency: { b: 1, a: 3, n: 2 }
// Q5. Longest Word: programming
// Q6. Shortest Word: I
// Q7. Total Words: 5
// Q8. Capitalized: Javascript Is A Programming Language