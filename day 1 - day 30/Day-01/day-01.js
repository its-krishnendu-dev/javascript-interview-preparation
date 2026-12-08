
// ==========================================
// DAY 01 - JAVASCRIPT INTERVIEW PREPARATION
// ==========================================


// Q1. Find the sum of array elements

let numbers1 = [10, 20, 30, 40, 50];
let sum = 0;

for(let i = 0; i < numbers1.length; i++){
  sum = sum + numbers1[i];
}

console.log("Q1. Sum:", sum);


// Q2. Find the largest number

let numbers2 = [12, 45, 7, 89, 23, 56];
let largest = numbers2[0];

for(let i = 0; i < numbers2.length; i++){
  if(numbers2[i] > largest){
    largest = numbers2[i];
  }
}

console.log("Q2. Largest:", largest);


// Q3. Find the smallest number

let numbers3 = [34, 12, 56, 7, 89, 3];
let smallest = numbers3[0];

for(let i = 0; i < numbers3.length; i++){
  if(numbers3[i] < smallest){
    smallest = numbers3[i];
  }
}

console.log("Q3. Smallest:", smallest);


// Q4. Find the second-largest distinct number

let numbers4 = [10, 25, 45, 30, 45, 20];

let firstLargest = -Infinity;
let secondLargest = -Infinity;

for(let i = 0; i < numbers4.length; i++){
  if(numbers4[i] > firstLargest){
    secondLargest = firstLargest;
    firstLargest = numbers4[i];
  }else if(numbers4[i] > secondLargest && numbers4[i] !== firstLargest){
    secondLargest = numbers4[i];
  }
}

console.log("Q4. Second Largest:", secondLargest);


// Q5. Separate even and odd numbers

let numbers5 = [10, 15, 20, 25, 30, 35];

let even = [];
let odd = [];

for(let i = 0; i < numbers5.length; i++){
  if(numbers5[i] % 2 === 0){
    even.push(numbers5[i]);
  }else{
    odd.push(numbers5[i]);
  }
}

console.log("Q5. Even:", even);
console.log("Q5. Odd:", odd);


// ==========================================
// END OF DAY 01
// ==========================================

// output
// Q1. Sum: 150
// Q2. Largest: 89
// Q3. Smallest: 3
// Q4. Second Largest: 30
// Q5. Even: [10, 20, 30]
// Q5. Odd: [15, 25, 35]


/*
========================================
DAY 1 - JAVASCRIPT ARRAY QUIZ
========================================

Q1. Which property gives the number of elements in an array?
A. size
B. length
C. count
D. total
Answer: B

Q2. What is the output?
const numbers = [10, 20, 30];
console.log(numbers[1]);

A. 10
B. 20
C. 30
D. undefined
Answer: B

Q3. Which method adds an element to the end of an array?
A. pop()
B. shift()
C. push()
D. unshift()
Answer: C

Q4. What does pop() do?
A. Removes the first element
B. Removes the last element
C. Adds an element
D. Sorts the array
Answer: B

Q5. What is the output?
const numbers = [5, 10, 15];
numbers.push(20);
console.log(numbers.length);

A. 3
B. 4
C. 5
D. 20
Answer: B

Q6. Which operator checks whether a number is even?
A. %
B. +
C. /
D. **
Answer: A

Q7. What is the output?
const numbers = [2, 4, 6];
console.log(numbers[0]);

A. 2
B. 4
C. 6
D. 0
Answer: A

Q8. Which method removes the first element?
A. pop()
B. shift()
C. push()
D. includes()
Answer: B

Q9. What is the output?
const numbers = [10, 20, 30];
console.log(numbers.includes(20));

A. 20
B. 1
C. true
D. false
Answer: C

Q10. Which loop is commonly used to visit every array element?
A. for loop
B. switch
C. if statement
D. break statement
Answer: A

========================================
DAY 1 REVISION
Topics: Arrays, indexing, length,
loops, push, pop, shift, includes,
largest, smallest, even and odd.
========================================
*/
