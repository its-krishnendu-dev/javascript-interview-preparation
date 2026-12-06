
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
