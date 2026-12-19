
# Day 06 – JavaScript Objects

## Overview

Today I learned about JavaScript objects, how to create objects, access properties, add and update properties, delete properties, and use built-in object methods.

I also practiced calculating the sum of object values using a loop.

## Topics Covered

1. Creating JavaScript objects
2. Accessing object properties
3. Adding new properties
4. Updating existing properties
5. Deleting object properties
6. `Object.keys()`
7. `Object.values()`
8. `Object.entries()`
9. Looping through object values

## Coding Problems Solved

### Q1. Create an Object and Access Properties

```javascript
const student = {
  name: "Krish",
  age: 22,
  course: "MERN Stack",
  city: "Kolkata"
};

console.log(student.name);
console.log(student.age);
console.log(student.course);
console.log(student.city);
```

**Output:**
```text
Krish
22
MERN Stack
Kolkata
```

**Explanation:** Objects store data in key-value pairs. We can access properties using dot notation.

**Real-world use case:** Storing user profile information in a frontend application.

### Q2. Add and Update Object Properties

```javascript
const car = {
  brand: "Toyota",
  model: "Fortuner"
};

car.model = "Innova";
car.color = "Black";

console.log(car);
```

**Output:**
```javascript
{
  brand: "Toyota",
  model: "Innova",
  color: "Black"
}
```

**Explanation:**
- `car.model = "Innova"` updates an existing property.
- `car.color = "Black"` adds a new property.

**Real-world use case:** Updating a user's profile or adding additional product information.

### Q3. Delete an Object Property

```javascript
const student = {
  name: "Rahul",
  age: 23,
  course: "JavaScript",
  city: "Kolkata"
};

delete student.city;

console.log(student);
```

**Output:**
```javascript
{
  name: "Rahul",
  age: 23,
  course: "JavaScript"
}
```

**Explanation:** The `delete` operator removes a property from an object.

**Real-world use case:** Removing an optional field from a user profile.

### Q4. Object.keys()

```javascript
const student = {
  name: "Krish",
  age: 22,
  course: "MERN Stack",
  city: "Kolkata"
};

const keys = Object.keys(student);

console.log(keys);
```

**Output:**
```javascript
["name", "age", "course", "city"]
```

**Explanation:** `Object.keys()` returns an array containing the object's property names.

**Real-world use case:** Getting all available field names from a form-data object.

### Q5. Object.values()

```javascript
const student = {
  name: "Krish",
  age: 22,
  course: "MERN Stack",
  city: "Kolkata"
};

const values = Object.values(student);

console.log(values);
```

**Output:**
```javascript
["Krish", 22, "MERN Stack", "Kolkata"]
```

**Explanation:** `Object.values()` returns an array containing all property values.

**Real-world use case:** Extracting values from an object for display or processing.

### Q6. Object.entries()

```javascript
const student = {
  name: "Krish",
  age: 22,
  course: "MERN Stack",
  city: "Kolkata"
};

const entries = Object.entries(student);

console.log(entries);
```

**Output:**
```javascript
[
  ["name", "Krish"],
  ["age", 22],
  ["course", "MERN Stack"],
  ["city", "Kolkata"]
]
```

**Explanation:** `Object.entries()` returns an array of key-value pairs. Each pair is represented as a two-element array.

**Real-world use case:** Iterating through settings or configuration objects.

### Q7. Calculate the Sum of Object Values

```javascript
const fruits = {
  apple: 3,
  banana: 5,
  orange: 2,
  mango: 4
};

let total = 0;

const allValues = Object.values(fruits);

for (let i = 0; i < allValues.length; i++) {
  total = total + allValues[i];
}

console.log(total);
```

**Output:**
```text
14
```

**Explanation:**
1. `Object.values()` extracts all values.
2. A `for` loop iterates through the values.
3. Each value is added to `total`.

**Real-world use case:** Calculating total product quantities or inventory counts.

## Important Object Methods

| Method / Operator | Purpose |
|---|---|
| `Object.keys()` | Returns property names |
| `Object.values()` | Returns property values |
| `Object.entries()` | Returns key-value pairs |
| `delete` | Removes an object property |
| Dot notation | Accesses or updates a property |

## Important Interview Concepts

### Can we modify an object declared with const?

Yes. `const` prevents reassignment of the variable, but it does not prevent modifying the object's properties.

```javascript
const user = {
  name: "Krish"
};

user.name = "Rahul"; // Allowed
user.age = 22;       // Allowed

// user = {};        // TypeError
```

### Difference Between Object.keys(), Object.values(), and Object.entries()

- `Object.keys()` returns keys.
- `Object.values()` returns values.
- `Object.entries()` returns key-value pairs.

## Technologies Used

- JavaScript
- Objects
- Object methods
- Loops
- Console

## Key Learning Outcomes

- Learned how to create and access objects.
- Learned how to add, update, and delete properties.
- Understood `Object.keys()`, `Object.values()`, and `Object.entries()`.
- Practiced extracting and processing object values.
- Understood why objects declared with `const` can still be modified.

## Day 06 Quiz

1. Which syntax correctly creates an object?
   - A. `const student = ["Krish", 22]`
   - B. `const student = { name: "Krish", age: 22 }`
   - C. `const student = (name: "Krish")`
   - D. `const student = <name, age>`

2. How can we access the name property?
   - A. `student.name`
   - B. `student-name`
   - C. `student(name)`
   - D. `student->name`

3. Which keyword deletes a property?
   - A. remove
   - B. pop
   - C. delete
   - D. clear

4. What does `Object.keys()` return?
   - A. An array of property names
   - B. An array of property values
   - C. A single property
   - D. A boolean

5. What does `Object.values()` return?
   - A. An array of keys
   - B. An array of values
   - C. An array of functions
   - D. An object length

6. What does `Object.entries()` return?
   - A. Only keys
   - B. Only values
   - C. Key-value pairs
   - D. Only numbers

7. What is the output after updating `car.model` to `"Innova"`?
   - A. Toyota
   - B. Fortuner
   - C. Innova
   - D. undefined

8. Can properties of an object declared with `const` be changed?
   - A. Yes
   - B. No

9. What is the output of `Object.values(fruits).length` for an object with three properties?
   - A. 2
   - B. 3
   - C. 5
   - D. 10

10. What is the sum of 80, 70, and 90?
    - A. 220
    - B. 230
    - C. 240
    - D. 250

### Quiz Result

**Score: 10/10**

## Day 06 Revision

- Object creation and property access
- Adding and updating properties
- Deleting properties
- `Object.keys()`
- `Object.values()`
- `Object.entries()`
- Looping through object values

## Progress

- Completed: Day 06
- Total: 30 Days
- Progress: 6/30

**Next Day:** JavaScript Functions

#JavaScript #JavaScriptObjects #FrontendDevelopment #InterviewPreparation
