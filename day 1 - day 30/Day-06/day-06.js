
// ==========================================
// DAY 6: JAVASCRIPT OBJECTS
// Frontend Developer Interview Preparation
// ==========================================


// Q1. Create an object and access its properties

const student1 = {
  name: "Krish",
  age: 22,
  course: "MERN Stack",
  city: "Kolkata"
};

console.log(student1.name);
console.log(student1.age);
console.log(student1.course);
console.log(student1.city);


// Q2. Add and update object properties

const car = {
  brand: "Toyota",
  model: "Fortuner"
};

// Update property
car.model = "Innova";

// Add new property
car.color = "Black";

console.log(car);


// Q3. Delete a property from an object

const student2 = {
  name: "Rahul",
  age: 23,
  course: "JavaScript",
  city: "Kolkata"
};

// Delete city property
delete student2.city;

console.log(student2);


// Q4. Use Object.keys()

const student3 = {
  name: "Krish",
  age: 22,
  course: "MERN Stack",
  city: "Kolkata"
};

const keys = Object.keys(student3);

console.log(keys);

// Output: ["name", "age", "course", "city"]


// Q5. Use Object.values()

const student4 = {
  name: "Krish",
  age: 22,
  course: "MERN Stack",
  city: "Kolkata"
};

const values = Object.values(student4);

console.log(values);

// Output: ["Krish", 22, "MERN Stack", "Kolkata"]


// Q6. Use Object.entries()

const student5 = {
  name: "Krish",
  age: 22,
  course: "MERN Stack",
  city: "Kolkata"
};

const entries = Object.entries(student5);

console.log(entries);

// Output:
// [
//   ["name", "Krish"],
//   ["age", 22],
//   ["course", "MERN Stack"],
//   ["city", "Kolkata"]
// ]


// Q7. Calculate the sum of all object values using a loop

const fruits = {
  apple: 3,
  banana: 5,
  orange: 2,
  mango: 4
};

let total = 0;

// Get all object values
const allValue = Object.values(fruits);

// Loop through the array
for (let i = 0; i < allValue.length; i++) {
  total = total + allValue[i];
}

console.log(total);

// Output: 14


// ==========================================
// DAY 6 COMPLETED
// ==========================================


/*
========================================
DAY 6 - JAVASCRIPT OBJECTS QUIZ
========================================

Q1. Which syntax correctly creates an object?
A. const student = ["Krish", 22];
B. const student = { name: "Krish", age: 22 };
C. const student = (name: "Krish");
D. const student = <name, age>;
Answer: B

Q2. How can you access the name property?
const student = { name: "Krish" };

A. student.name
B. student-name
C. student(name)
D. student->name
Answer: A

Q3. Which keyword deletes a property
from an object?
A. remove
B. pop
C. delete
D. clear
Answer: C

Q4. What does Object.keys() return?
A. An array of property names
B. An array of property values
C. A single property
D. A boolean
Answer: A

Q5. What does Object.values() return?
A. An array of keys
B. An array of values
C. An array of functions
D. An object length
Answer: B

Q6. What does Object.entries() return?
A. Only keys
B. Only values
C. Key-value pairs
D. Only numbers
Answer: C

Q7. What is the output?
const car = {
    brand: "Toyota",
    model: "Fortuner"
};

car.model = "Innova";
console.log(car.model);

A. Toyota
B. Fortuner
C. Innova
D. undefined
Answer: C

Q8. Can properties of an object declared
with const be changed?
A. Yes
B. No
Answer: A

Q9. What is the output?
const fruits = {
    apple: 3,
    banana: 5,
    orange: 2
};

console.log(Object.values(fruits).length);

A. 2
B. 3
C. 5
D. 10
Answer: B

Q10. What is the sum of the object values?
const marks = {
    maths: 80,
    english: 70,
    science: 90
};

A. 220
B. 230
C. 240
D. 250
Answer: C

========================================
DAY 6 REVISION
Topics: Create objects, access properties,
add and update properties, delete,
Object.keys(), Object.values(),
Object.entries() and looping through values.

Recorded Quiz Score: 10/10
========================================
*/
