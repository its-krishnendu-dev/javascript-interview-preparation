
# Day 15 – JavaScript ES6+ Features

## Overview

Today I learned important modern JavaScript (ES6+) features that make code cleaner, shorter, more readable, and easier to maintain.

I practiced variable declarations, arrow functions, template literals, destructuring, spread and rest operators, default parameters, enhanced object literals, optional chaining, nullish coalescing, and modern iteration methods.

I also built a practical **Student Management System** example using multiple ES6+ features together.

## Topics Covered

1. `let`, `const`, and `var`
2. Arrow Functions
3. Template Literals
4. Array and Object Destructuring
5. Spread Operator
6. Rest Parameters
7. Default Parameters
8. Enhanced Object Literals
9. Optional Chaining (`?.`)
10. Nullish Coalescing (`??`)
11. `for...of` and `for...in`
12. Practical ES6+ Student Management System

---

## Lessons and Code Examples

### Lesson 1 – let, const, and var

JavaScript provides three keywords for declaring variables.

- `var`: Function-scoped; can be redeclared and reassigned.
- `let`: Block-scoped; can be reassigned but not redeclared in the same scope.
- `const`: Block-scoped; cannot be reassigned.

```javascript
var name = "Krish";
var name = "Rahul";

let age = 25;
age = 26;

const course = "MERN";

console.log(name);   // Rahul
console.log(age);    // 26
console.log(course); // MERN
```

**Important:** A `const` object cannot be reassigned, but its properties can be modified.

```javascript
const student = {
  name: "Krish",
  age: 25
};

student.age = 26;

console.log(student.age); // 26
```

Best practice:
- Use `const` by default.
- Use `let` when reassignment is needed.
- Avoid `var` in modern JavaScript.

### Lesson 2 – Arrow Functions

Arrow functions provide a shorter syntax for writing functions.

```javascript
const greet = (name) => {
  return `Hello ${name}`;
};

console.log(greet("Krish"));
// Hello Krish
```

**Implicit return:**

```javascript
const add = (a, b) => a + b;

console.log(add(10, 20)); // 30
```

**Single parameter:**

```javascript
const square = number => number * number;

console.log(square(5)); // 25
```

Important: Arrow functions do not have their own `this`. They inherit it from their surrounding lexical scope.

### Lesson 3 – Template Literals

Template literals use backticks and `${}` to insert variables and expressions into strings.

```javascript
const name = "Krish";
const age = 25;

const message = `My name is ${name} and I am ${age} years old.`;

console.log(message);
```

Output:

```text
My name is Krish and I am 25 years old.
```

**Advantages:**
- Easy variable interpolation.
- Supports multiline strings.
- Supports expressions inside strings.

### Lesson 4 – Destructuring

Destructuring extracts values from arrays and properties from objects into variables.

**Array destructuring:**

```javascript
const fruits = ["Apple", "Banana", "Mango"];

const [first, second, third] = fruits;

console.log(first);  // Apple
console.log(second); // Banana
console.log(third);  // Mango
```

**Skipping array elements:**

```javascript
const numbers = [10, 20, 30];

const [first, , third] = numbers;

console.log(first); // 10
console.log(third); // 30
```

**Object destructuring:**

```javascript
const student = {
  name: "Krish",
  age: 25,
  course: "MERN"
};

const {
  name: studentName,
  age: studentAge
} = student;

console.log(studentName); // Krish
console.log(studentAge);  // 25
```

**Real-world use case:** Extracting user information from API responses.

### Lesson 5 – Spread Operator

The spread operator (`...`) expands array elements or object properties.

**Copying and extending arrays:**

```javascript
const oldFruits = ["Apple", "Banana"];

const newFruits = [...oldFruits, "Mango", "Orange"];

console.log(newFruits);
```

**Copying and updating objects:**

```javascript
const oldUser = {
  name: "Krish",
  age: 25
};

const updatedUser = {
  ...oldUser,
  age: 26,
  city: "Kolkata"
};

console.log(updatedUser);
```

Important: Spread creates a shallow copy, not a deep copy. Nested objects and arrays may still share references.

### Lesson 6 – Rest Parameters

Rest parameters collect multiple function arguments into a single array.

```javascript
function calculateTotal(...prices) {
  let total = 0;

  for (const price of prices) {
    total += price;
  }

  return total;
}

console.log(calculateTotal(100, 200, 300));
// 600
```

**Important:** A rest parameter must be the last parameter in a function.

### Lesson 7 – Default Parameters

Default parameters provide fallback values when an argument is omitted or passed as `undefined`.

```javascript
function greet(name = "Guest") {
  return `Hello ${name}`;
}

console.log(greet("Krish")); // Hello Krish
console.log(greet());        // Hello Guest
```

Important: Passing `null`, `0`, or an empty string does not trigger the default parameter.

### Lesson 8 – Enhanced Object Literals

ES6 provides shorter syntax for creating object properties and methods.

**Property shorthand:**

```javascript
const name = "Krish";
const age = 25;

const student = {
  name,
  age
};
```

**Method shorthand:**

```javascript
const employee = {
  name: "Krish",

  showDetails() {
    console.log(`Employee: ${this.name}`);
  }
};

employee.showDetails();
```

**Computed property names:**

```javascript
const propertyName = "city";

const employeeDetails = {
  [propertyName]: "Kolkata"
};

console.log(employeeDetails.city);
// Kolkata
```

### Lesson 9 – Optional Chaining

Optional chaining (`?.`) safely accesses properties when an intermediate value might be `null` or `undefined`.

```javascript
const user = {
  name: "Krish"
};

console.log(user.address?.city);
// undefined
```

**Nested optional chaining:**

```javascript
const student = {
  name: "Krish",
  address: {
    city: "Kolkata"
  }
};

console.log(student.address?.city);
// Kolkata

console.log(student.contact?.phone);
// undefined
```

**Real-world use case:** Accessing optional fields in API responses without causing errors.

### Lesson 10 – Nullish Coalescing

The nullish coalescing operator (`??`) returns a fallback value only when the left-hand value is `null` or `undefined`.

```javascript
const userName = null;

console.log(userName ?? "Guest");
// Guest
```

**Difference between `||` and `??`:**

```javascript
const quantity = 0;

console.log(quantity || 1); // 1
console.log(quantity ?? 1); // 0
```

| Operator | Checks |
|---|---|
| `||` | All falsy values |
| `??` | Only null and undefined |

### Lesson 11 – for...of and for...in

**for...of:** Iterates over values of iterable objects.

```javascript
const colors = ["Red", "Green", "Blue"];

for (const color of colors) {
  console.log(color);
}
```

**for...in:** Iterates over enumerable property keys.

```javascript
const employee = {
  name: "Krish",
  age: 25,
  course: "MERN"
};

for (const key in employee) {
  console.log(key, employee[key]);
}
```

| for...of | for...in |
|---|---|
| Iterates over values | Iterates over keys |
| Commonly used with arrays and strings | Commonly used with objects |
| Does not directly provide indexes | Provides property keys |

### Lesson 12 – Practical ES6+ Example: Student Management System

This example combines multiple ES6+ features.

```javascript
const students = [
  { name: "Krish", age: 25, marks: 85 },
  { name: "Rahul", age: 24, marks: 90 }
];

// Arrow function and map()
const getStudentNames = () => {
  return students.map(student => student.name);
};

console.log(getStudentNames());
// ["Krish", "Rahul"]

// Template literals and default parameters
const welcomeMessage = (name = "Guest") => {
  return `Welcome ${name} to our Student System`;
};

console.log(welcomeMessage("Krish"));

// Destructuring
const { name, age } = students[0];

console.log(name, age);
// Krish 25

// Spread operator
const newStudent = {
  ...students[0],
  city: "Kolkata"
};

// Rest parameters
const calculateMarks = (...marks) => {
  return marks.reduce((total, mark) => total + mark, 0);
};

console.log(calculateMarks(85, 90, 95));
// 270

// Optional chaining
console.log(students[0].address?.city);
// undefined

// Nullish coalescing
const phone = students[0].phone ?? "Not Available";

console.log(phone);
// Not Available

// for...of
for (const student of students) {
  console.log(`${student.name}: ${student.marks}`);
}
```

**Features practiced:**
- Arrow functions
- `map()` and `reduce()`
- Template literals
- Default parameters
- Destructuring
- Spread operator
- Rest parameters
- Optional chaining
- Nullish coalescing
- `for...of`

---

## Important Concepts to Remember

| Concept | Purpose |
|---|---|
| `let` | Block-scoped variable that can be reassigned |
| `const` | Block-scoped variable that cannot be reassigned |
| Arrow function | Shorter function syntax with lexical `this` |
| Template literal | String interpolation and multiline strings |
| Destructuring | Extract values from arrays and objects |
| Spread (`...`) | Expand iterable values or object properties |
| Rest (`...`) | Collect remaining arguments into an array |
| Default parameters | Provide fallback argument values |
| Optional chaining (`?.`) | Safely access potentially missing properties |
| Nullish coalescing (`??`) | Provide fallback for null or undefined |
| `for...of` | Iterate over iterable values |
| `for...in` | Iterate over enumerable property keys |

## Technologies Used

- JavaScript
- ES6+ Features
- Node.js
- VS Code

## Key Learning Outcomes

- Understand modern JavaScript variable declarations.
- Write cleaner functions using arrow syntax.
- Work with strings using template literals.
- Extract array and object values using destructuring.
- Copy and update arrays and objects using spread.
- Collect function arguments using rest parameters.
- Use default parameters for fallback values.
- Create objects using enhanced object literal syntax.
- Safely access nested properties using optional chaining.
- Handle fallback values using nullish coalescing.
- Iterate over arrays, strings, and object properties.
- Combine ES6+ features in practical applications.

---

## Day 15 – JavaScript Interview Revision Quiz

### Q1. Which keyword is block-scoped?

- A. var
- B. let
- C. Both var and let
- D. None

**Answer: B – let**

### Q2. Which statement about arrow functions is correct?

- A. They always have their own this.
- B. They cannot return values.
- C. They do not have their own this.
- D. They must use the function keyword.

**Answer: C – They do not have their own this.**

### Q3. Which syntax is used for template literals?

- A. Single quotes
- B. Double quotes
- C. Backticks
- D. Parentheses

**Answer: C – Backticks**

### Q4. Which syntax is used for object destructuring?

- A. `const [studentName] = student`
- B. `const { studentName } = student`
- C. `const (studentName) = student`
- D. `const studentName = { student }`

**Answer: B – Curly braces**

### Q5. What does the spread operator do?

- A. Deletes values.
- B. Expands elements or properties.
- C. Creates a loop.
- D. Converts an object into a string.

**Answer: B – Expands elements or properties**

### Q6. What does a Rest Parameter do?

- A. Expands an array.
- B. Collects arguments into an array.
- C. Creates an object.
- D. Creates a Promise.

**Answer: B – Collects arguments into an array**

### Q7. When is a default parameter used?

- A. When argument is null.
- B. When argument is undefined or omitted.
- C. When argument is zero.
- D. When argument is an empty string.

**Answer: B – When argument is undefined or omitted**

### Q8. Which operator checks only null and undefined?

- A. `||`
- B. `&&`
- C. `??`
- D. `==`

**Answer: C – `??`**

### Q9. What does for...of return when iterating over an array?

- A. Indexes
- B. Values
- C. Object keys
- D. Array length

**Answer: B – Values**

### Q10. What does optional chaining (`?.`) help us do?

- A. Delete properties.
- B. Safely access possibly missing nested properties.
- C. Create arrays.
- D. Convert strings.

**Answer: B – Safely access possibly missing nested properties**

---

## Quiz Result

- Total Questions: 10
- Correct Answers: Not recorded
- Score: Not recorded

## Day 15 Revision Checklist

- [ ] Understand `var`, `let`, and `const`.
- [ ] Practice arrow functions.
- [ ] Understand template literals.
- [ ] Practice array and object destructuring.
- [ ] Understand spread and rest operators.
- [ ] Practice default parameters.
- [ ] Understand enhanced object literals.
- [ ] Practice optional chaining.
- [ ] Understand `||` vs `??`.
- [ ] Practice `for...of` and `for...in`.
- [ ] Complete the Student Management System example.
- [ ] Revise all 10 interview questions.

## Progress

- Completed: Day 15 / 30
- Current Topic: JavaScript ES6+ Features
- Status: Completed

## Next Day

**Day 16 – JavaScript Modules and Strict Mode**

---

#JavaScript #ES6 #ModernJavaScript #FrontendDevelopment #JavaScriptInterview #MERNStack #CodingPractice
