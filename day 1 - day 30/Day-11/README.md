
# Day 11 – JavaScript Prototypes and Inheritance

## Overview

Today I learned about JavaScript prototypes, the prototype chain, constructor functions, prototypal inheritance, and ES6 classes.

I also practiced implementing inheritance using both constructor functions and classes with `extends` and `super()`.

## Topics Covered

1. What is a prototype?
2. Prototype chain
3. `__proto__` vs `prototype`
4. Constructor functions
5. Prototypal inheritance
6. Classes and `extends`
7. Practical employee and developer inheritance

## Lessons and Coding Problems

### Lesson 1 – What is a Prototype?

```javascript
const student = {
  name: "Krish",
  course: "MERN Stack"
};

console.log(student.name);
console.log(student.toString());
```

**Output:**
```text
Krish
[object Object]
```

**Explanation:** A prototype is an object from which another object can inherit properties and methods.

JavaScript objects can access inherited methods such as `toString()` through their prototype chain.

**Real-world use case:** Sharing common methods between objects without defining the same method repeatedly.

### Lesson 2 – Prototype Chain

```javascript
const person = {
  greet: function() {
    console.log("Hello!");
  }
};

const learner = Object.create(person);

learner.name = "Krish";

console.log(learner.name);

learner.greet();

console.log(Object.getPrototypeOf(learner) === person);
```

**Output:**
```text
Krish
Hello!
true
```

**Explanation:**

- `Object.create(person)` creates a new object whose prototype is `person`.
- `learner` has its own `name` property.
- `greet()` is inherited from `person`.
- `Object.getPrototypeOf()` returns the prototype of an object.

If JavaScript cannot find a property directly on an object, it searches the prototype chain.

**Real-world use case:** Sharing common functionality between different objects, such as multiple user types.

### Lesson 3 – __proto__ vs prototype

```javascript
function Student(name) {
  this.name = name;
}

Student.prototype.sayName = function() {
  console.log("My name is " + this.name);
};

const student1 = new Student("Krish");

console.log(
  Student.prototype === Object.getPrototypeOf(student1)
);

console.log(
  student1.__proto__ === Student.prototype
);

student1.sayName();
```

**Output:**
```text
true
true
My name is Krish
```

**Explanation:**

- `prototype` is a property of constructor functions.
- `Object.getPrototypeOf()` returns the actual prototype of an object.
- `__proto__` is a legacy accessor for an object's prototype. Prefer `Object.getPrototypeOf()` when reading prototypes.

**Real-world use case:** Understanding how constructor-created objects share methods.

### Lesson 4 – Constructor Functions

```javascript
function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}

Car.prototype.showCar = function() {
  console.log(this.brand + " " + this.model);
};

const car1 = new Car("Toyota", "Fortuner");

car1.showCar();

console.log(car1 instanceof Car);
```

**Output:**
```text
Toyota Fortuner
true
```

**Explanation:**

- A constructor function initializes properties on a new object.
- The `new` keyword creates an object and connects it to `Car.prototype`.
- `showCar()` is shared through the prototype.
- `instanceof` checks whether `Car.prototype` appears in the object's prototype chain.

**Real-world use case:** Creating multiple product, employee, or vehicle objects with shared functionality.

### Lesson 5 – Prototypal Inheritance

```javascript
const animal = {
  eat: function() {
    console.log(this.name + " is eating.");
  }
};

const dog = Object.create(animal);

dog.name = "Tommy";

dog.bark = function() {
  console.log("Woof!");
};

dog.eat();
dog.bark();
```

**Output:**
```text
Tommy is eating.
Woof!
```

**Explanation:**

- `dog` inherits from `animal`.
- `eat()` comes from the parent prototype.
- `bark()` belongs directly to `dog`.

**Real-world use case:** Creating different object types that share common behavior.

### Lesson 6 – Classes and extends

```javascript
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  showDetails() {
    console.log("Name: " + this.name);
    console.log("Salary: " + this.salary);
  }
}

class Developer extends Employee {
  constructor(name, salary, language) {
    super(name, salary);
    this.language = language;
  }

  showLanguage() {
    console.log("Language: " + this.language);
  }
}

const developer = new Developer(
  "Krishnendu",
  30000,
  "JavaScript"
);

developer.showDetails();
developer.showLanguage();
```

**Output:**
```text
Name: Krishnendu
Salary: 30000
Language: JavaScript
```

**Explanation:**

- `Employee` is the parent class.
- `Developer` is the child class.
- `extends` establishes class inheritance.
- `super()` calls the parent constructor.
- The child class inherits the parent's methods.

**Real-world use case:** Building employee management systems with different employee roles that share common properties and behavior.

### Lesson 7 – Practical Employee and Developer Inheritance

```javascript
// Parent constructor
function EmployeeConstructor(name, salary) {
  this.name = name;
  this.salary = salary;
}

// Parent prototype method
EmployeeConstructor.prototype.showDetails = function() {
  console.log("Name: " + this.name);
  console.log("Salary: " + this.salary);
};

// Child constructor
function DeveloperConstructor(name, salary, language) {
  EmployeeConstructor.call(this, name, salary);

  this.language = language;
}

// Connect child prototype to parent prototype
DeveloperConstructor.prototype = Object.create(
  EmployeeConstructor.prototype
);

// Restore constructor reference
DeveloperConstructor.prototype.constructor = DeveloperConstructor;

// Child prototype method
DeveloperConstructor.prototype.showLanguage = function() {
  console.log("Language: " + this.language);
};

// Create developer object
const developer1 = new DeveloperConstructor(
  "Krishnendu",
  30000,
  "JavaScript"
);

developer1.showDetails();
developer1.showLanguage();

console.log(
  developer1 instanceof DeveloperConstructor
);

console.log(
  developer1 instanceof EmployeeConstructor
);

console.log(
  DeveloperConstructor.prototype.constructor === DeveloperConstructor
);
```

**Output:**
```text
Name: Krishnendu
Salary: 30000
Language: JavaScript
true
true
true
```

**Explanation:**

1. `EmployeeConstructor` initializes the parent properties.
2. `EmployeeConstructor.call(this, name, salary)` executes the parent constructor with the current developer object as `this`.
3. `Object.create(EmployeeConstructor.prototype)` connects the developer prototype to the employee prototype.
4. `.constructor = DeveloperConstructor` restores the child constructor reference.
5. The developer object can access methods from both prototypes.

**Real-world use case:** Building role-based systems where developers, managers, and designers share common employee information but have their own additional properties and methods.

## Important Interview Concepts

### What is a Prototype?

A prototype is an object that another object can inherit properties and methods from.

### What is the Prototype Chain?

The prototype chain is the mechanism JavaScript uses to search for properties and methods through an object's prototype and its ancestors.

### Difference Between prototype and __proto__

| prototype | __proto__ |
|---|---|
| Property of constructor functions | Legacy accessor on objects |
| Used to define shared instance methods | Provides access to an object's prototype |
| Used when objects are created with `new` | Prefer `Object.getPrototypeOf()` instead |

### What does the new keyword do?

When used with a constructor function, `new`:

1. Creates a new object.
2. Links the object's prototype to the constructor's `prototype`.
3. Calls the constructor with `this` referring to the new object.
4. Returns the new object unless the constructor explicitly returns another object.

### What does Object.create() do?

`Object.create()` creates a new object with the specified prototype.

```javascript
const parent = {
  greet() {
    console.log("Hello!");
  }
};

const child = Object.create(parent);

child.greet();
```

**Output:**
```text
Hello!
```

It does not call the parent constructor.

### What does call() do in Constructor Inheritance?

```javascript
function Employee(name, salary) {
  this.name = name;
  this.salary = salary;
}

function Developer(name, salary) {
  Employee.call(this, name, salary);
}
```

`call()` executes the parent constructor with the child object as `this`, initializing the parent's properties on the child object.

### Why do we restore the constructor property?

```javascript
Developer.prototype = Object.create(Employee.prototype);

Developer.prototype.constructor = Developer;
```

Replacing the prototype creates a new object whose inherited `constructor` property points to `Employee`.

Restoring it makes `Developer.prototype.constructor` point to `Developer` again.

### Difference Between Classes and Constructor Functions

| Constructor Functions | ES6 Classes |
|---|---|
| Traditional JavaScript approach | Modern class syntax |
| Uses `prototype` directly | Uses `class` and methods |
| Inheritance uses `Object.create()` and `call()` | Inheritance uses `extends` and `super()` |
| Methods can be added manually to prototypes | Methods are defined inside the class body |

**Important:** JavaScript classes also use prototypes internally. Classes provide a cleaner syntax for working with prototypal inheritance.

## Technologies Used

- JavaScript
- Objects
- Prototypes
- Prototype chain
- Constructor functions
- `Object.create()`
- `Object.getPrototypeOf()`
- `call()`
- `instanceof`
- ES6 classes
- `extends`
- `super()`

## Key Learning Outcomes

- Understood JavaScript prototypes.
- Learned how the prototype chain works.
- Understood the difference between `prototype` and `__proto__`.
- Practiced constructor functions.
- Learned how to create objects using `Object.create()`.
- Implemented prototypal inheritance.
- Practiced class inheritance using `extends` and `super()`.
- Built a practical employee and developer inheritance example.

## Day 11 Interview Quiz

1. What is a prototype?
   - A. A special loop
   - B. An object from which another object can inherit
   - C. A type of variable
   - D. A function that runs only once

2. If JavaScript cannot find a property on an object, what does it do?
   - A. Stops immediately
   - B. Deletes the property
   - C. Searches the prototype chain
   - D. Converts it to a string

3. What does `Student.prototype` represent?
   - A. Shared prototype object used by Student instances
   - B. Name of the Student function
   - C. A new Student instance
   - D. Constructor's return value

4. What does the `new` keyword do?
   - A. Only calls the function
   - B. Creates an object, links its prototype, and calls the constructor
   - C. Deletes the constructor
   - D. Converts the function into a class

5. What does `Object.create(Employee.prototype)` do?
   - A. Copies Employee's name and salary
   - B. Creates a new Employee instance
   - C. Creates an object whose prototype is Employee.prototype
   - D. Calls Employee's constructor

6. What does `Employee.call(this, name, salary)` do?
   - A. Creates a separate Employee object
   - B. Calls Employee with `this` set to the current Developer object
   - C. Connects the prototype chain
   - D. Converts Developer into a class

7. Why do we write `Developer.prototype.constructor = Developer`?
   - A. To connect the prototype chain
   - B. To copy all Employee methods
   - C. To restore the constructor reference to Developer
   - D. To create a Developer instance

8. Which keyword is used for class inheritance?
   - A. inherit
   - B. extends
   - C. prototype
   - D. create

9. What does `super()` do?
   - A. Calls the parent class constructor
   - B. Deletes the parent class
   - C. Creates a prototype manually
   - D. Calls every parent method

10. What happens if Developer.prototype is not connected to Employee.prototype and `showDetails()` exists only on Employee.prototype?
    - A. It works normally
    - B. It returns false
    - C. It throws a TypeError when called
    - D. It creates showDetails automatically

## Quiz Answers and Explanations

| Question | Answer | Explanation |
|---|---|---|
| Q1 | B | A prototype is an object another object can inherit from. |
| Q2 | C | JavaScript searches the prototype chain. |
| Q3 | A | Student.prototype is shared by Student instances. |
| Q4 | B | `new` creates an object, links its prototype, and calls the constructor. |
| Q5 | C | Object.create() creates an object with the given prototype. |
| Q6 | B | call() invokes Employee with the current Developer object as this. |
| Q7 | C | It restores the constructor reference after replacing the prototype. |
| Q8 | B | extends creates class inheritance. |
| Q9 | A | super() calls the parent class constructor. |
| Q10 | C | Without the prototype connection, the inherited method cannot be found, so calling it throws a TypeError. |

## Quiz Result

- Total questions: 10
- Recorded score: Not provided
- Quiz status: Questions and answers prepared for revision

## Day 11 Revision

- What is a prototype?
- Prototype chain
- `__proto__` vs `prototype`
- Constructor functions
- `Object.create()`
- Prototypal inheritance
- `call()` in constructor inheritance
- Constructor reference restoration
- Classes and `extends`
- `super()`

## Progress

- Completed: Day 11
- Total: 30 Days
- Progress: 11/30

**Next Day:** Continue JavaScript Interview Preparation.

#JavaScript #Prototypes #Inheritance #OOP #FrontendDevelopment #InterviewPreparation
