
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