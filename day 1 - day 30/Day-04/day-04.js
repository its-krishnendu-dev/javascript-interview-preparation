
// ==========================================
// DAY 04 - JAVASCRIPT INTERVIEW PREPARATION
// ==========================================


// Q1. Remove duplicate elements from an array

let numbers1 = [1, 2, 3, 2, 4, 1, 5];
let uniqueNumbers = [];

for(let i = 0; i < numbers1.length; i++){
  if(!uniqueNumbers.includes(numbers1[i])){
    uniqueNumbers.push(numbers1[i]);
  }
}

console.log("Q1. Unique Elements:", uniqueNumbers);


// Q2. Find the second smallest distinct number

let numbers2 = [10, 5, 20, 8, 5, 3];

let smallest = Infinity;
let secondSmallest = Infinity;

for(let i = 0; i < numbers2.length; i++){
  if(numbers2[i] < smallest){
    secondSmallest = smallest;
    smallest = numbers2[i];
  }else if(numbers2[i] < secondSmallest && numbers2[i] !== smallest){
    secondSmallest = numbers2[i];
  }
}

console.log("Q2. Second Smallest:", secondSmallest);


// Q3. Find the missing number from 1 to n

let numbers3 = [1, 2, 3, 5, 6];
let n = 6;
let total = n * (n + 1) / 2;
let sum = 0;

for(let i = 0; i < numbers3.length; i++){
  sum = sum + numbers3[i];
}

let missingNumber = total - sum;

console.log("Q3. Missing Number:", missingNumber);


// Q4. Find common elements between two arrays

let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];
let common = [];

for(let i = 0; i < arr1.length; i++){
  if(arr2.includes(arr1[i]) && !common.includes(arr1[i])){
    common.push(arr1[i]);
  }
}

console.log("Q4. Common Elements:", common);


// Q5. Reverse each word in a sentence

let str1 = "hello world";
let words1 = str1.split(' ');
let reversedWords = [];

for(let i = 0; i < words1.length; i++){
  let reversed = "";

  for(let j = words1[i].length - 1; j >= 0; j--){
    reversed = reversed + words1[i][j];
  }

  reversedWords.push(reversed);
}

console.log("Q5. Reverse Each Word:", reversedWords.join(' '));


// Q6. Find the most repeated character

let str2 = "programming";
let frequency = {};
let maxCount = 0;
let mostRepeated = "";

for(let i = 0; i < str2.length; i++){
  let char = str2[i];

  if(frequency[char]){
    frequency[char]++;
  }else{
    frequency[char] = 1;
  }

  if(frequency[char] > maxCount){
    maxCount = frequency[char];
    mostRepeated = char;
  }
}

console.log("Q6. Most Repeated Character:", mostRepeated);
console.log("Q6. Count:", maxCount);


// Q7. Check whether a string contains only digits

let str3 = "12345";
let onlyDigits = str3.length > 0;

for(let i = 0; i < str3.length; i++){
  if(str3[i] < '0' || str3[i] > '9'){
    onlyDigits = false;
    break;
  }
}

if(onlyDigits){
  console.log("Q7. Contains Only Digits: Yes");
}else{
  console.log("Q7. Contains Only Digits: No");
}


// ==========================================
// END OF DAY 04
// ==========================================

// output
// Q1. Unique Elements: [1, 2, 3, 4, 5]
// Q2. Second Smallest: 5
// Q3. Missing Number: 4
// Q4. Common Elements: [3, 4, 5]
// Q5. Reverse Each Word: olleh dlrow
// Q6. Most Repeated Character: r
// Q6. Count: 2
// Q7. Contains Only Digits: Yes


/*
========================================
DAY 4 - INTERMEDIATE JAVASCRIPT QUIZ
========================================

Q1. Which method can help remove duplicate
values from an array when used with Set?
A. Map
B. Set
C. Reduce only
D. Join
Answer: B

Q2. What is the second-smallest distinct
number in [5, 2, 8, 2, 4]?
A. 2
B. 4
C. 5
D. 8
Answer: B

Q3. What is the sum of numbers from 1 to 5?
A. 10
B. 15
C. 20
D. 25
Answer: B

Q4. Which method checks whether an array
contains a particular value?
A. includes()
B. slice()
C. join()
D. reverse()
Answer: A

Q5. What is the output?
console.log("hello".indexOf("z"));

A. 0
B. 1
C. -1
D. undefined
Answer: C

Q6. What is the purpose of a frequency object?
A. To store character counts
B. To reverse an array
C. To sort numbers
D. To remove spaces
Answer: A

Q7. Which loop condition visits every character
in a string without going out of bounds?
A. i <= str.length
B. i < str.length
C. i > str.length
D. i = str.length
Answer: B

Q8. What does break do inside a loop?
A. Skips only the current iteration
B. Stops the loop
C. Restarts the loop
D. Adds an element
Answer: B

Q9. Which comparison checks whether a string
contains only digits from 0 to 9?
A. char >= "0" && char <= "9"
B. char === "0" || char === "9"
C. char > "9"
D. char < "0"
Answer: A

Q10. When reversing each word in a sentence,
the inner loop should work on:
A. The entire sentence only
B. Each individual word
C. Only the first character
D. The number of words
Answer: B

========================================
DAY 4 REVISION
Topics: Remove duplicates, second-smallest,
missing number, common elements, reverse
each word, most repeated character and
digit-only string checking.

Recorded Round 1 Score: 7/10
Round 2: Unanswered
========================================
*/
