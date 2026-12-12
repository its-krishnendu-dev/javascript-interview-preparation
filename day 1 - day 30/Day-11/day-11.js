
// ============================================================
// DAY 11 - JAVASCRIPT INTERVIEW PREPARATION
// Topic: Prototypes and Inheritance
// ============================================================


// ============================================================
// LESSON 1 - WHAT IS A PROTOTYPE?
// ============================================================

// A prototype is an object from which another object can inherit
// properties and methods.

const student = {
  name: "Krish",
  course: "MERN Stack"
};

console.log("\n--- LESSON 1: PROTOTYPE ---");
console.log(student.name);
console.log(student.toString());


// ============================================================
// LESSON 2 - PROTOTYPE CHAIN
// ============================================================

// If JavaScript cannot find a property on an object,
// it searches its prototype chain.

const person = {
  greet: function () {
    console.log("Hello!");
  }
};

const learner = Object.create(person);
learner.name = "Krish";

console.log("\n--- LESSON 2: PROTOTYPE CHAIN ---");
console.log(learner.name);
learner.greet();

console.log(Object.getPrototypeOf(learner) === person);
// true


// ============================================================
// LESSON 3 - __proto__ VS prototype
// ============================================================

// prototype: Property of constructor functions.
// __proto__: Legacy accessor to an object's prototype.

function Student(name) {
  this.name = name;
}

Student.prototype.sayName = function () {
  console.log("My name is " + this.name);
};

const student1 = new Student("Krish");

console.log("\n--- LESSON 3: __proto__ VS prototype ---");

console.log(
  Student.prototype === Object.getPrototypeOf(student1)
);
// true

console.log(student1.__proto__ === Student.prototype);
// true (legacy)

student1.sayName();


// ============================================================
// LESSON 4 - CONSTRUCTOR FUNCTIONS
// ============================================================

function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}

Car.prototype.showCar = function () {
  console.log(this.brand + " " + this.model);
};

const car1 = new Car("Toyota", "Fortuner");

console.log("\n--- LESSON 4: CONSTRUCTOR FUNCTIONS ---");
car1.showCar();

console.log(car1 instanceof Car);
// true


// ============================================================
// LESSON 5 - PROTOTYPAL INHERITANCE
// ============================================================

const animal = {
  eat: function () {
    console.log(this.name + " is eating.");
  }
};

const dog = Object.create(animal);

dog.name = "Tommy";

dog.bark = function () {
  console.log("Woof!");
};

console.log("\n--- LESSON 5: PROTOTYPAL INHERITANCE ---");

dog.eat();
dog.bark();


// ============================================================
// LESSON 6 - CLASSES AND extends
// ============================================================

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

const developerUsingClass = new Developer(
  "Krishnendu",
  30000,
  "JavaScript"
);

console.log("\n--- LESSON 6: CLASSES AND EXTENDS ---");

developerUsingClass.showDetails();
developerUsingClass.showLanguage();


// ============================================================
// LESSON 7 - PRACTICAL EMPLOYEE AND DEVELOPER INHERITANCE
// ============================================================

// Parent constructor

function EmployeeConstructor(name, salary) {
  this.name = name;
  this.salary = salary;
}

// Parent prototype method

EmployeeConstructor.prototype.showDetails = function () {
  console.log("Name: " + this.name);
  console.log("Salary: " + this.salary);
};


// Child constructor

function DeveloperConstructor(name, salary, language) {

  // Initializes parent properties on this Developer object
  EmployeeConstructor.call(this, name, salary);

  this.language = language;
}


// Connect Developer prototype to Employee prototype

DeveloperConstructor.prototype = Object.create(
  EmployeeConstructor.prototype
);


// Restore the constructor reference

DeveloperConstructor.prototype.constructor = DeveloperConstructor;


// Developer's own prototype method

DeveloperConstructor.prototype.showLanguage = function () {
  console.log("Language: " + this.language);
};


// Create Developer object

const developer1 = new DeveloperConstructor(
  "Krishnendu",
  30000,
  "JavaScript"
);

console.log("\n--- LESSON 7: PRACTICAL INHERITANCE ---");

developer1.showDetails();
developer1.showLanguage();

console.log(
  developer1 instanceof DeveloperConstructor
);
// true

console.log(
  developer1 instanceof EmployeeConstructor
);
// true

console.log(
  DeveloperConstructor.prototype.constructor === DeveloperConstructor
);
// true


// ============================================================
// DAY 11 - 10 INTERVIEW QUIZ QUESTIONS
// ============================================================

// Q1. What is a prototype?
// A. A special loop
// B. An object from which another object can inherit
// C. A type of variable
// D. A function that runs only once

// Q2. If JavaScript cannot find a property on an object,
//     what does it do?
// A. Stops immediately
// B. Deletes the property
// C. Searches the prototype chain
// D. Converts it to a string

// Q3. What does Student.prototype represent?
// A. Shared prototype object used by Student instances
// B. Name of the Student function
// C. A new Student instance
// D. Constructor's return value

// Q4. What does the new keyword do?
// A. Only calls the function
// B. Creates an object, links its prototype, and calls constructor
// C. Deletes the constructor
// D. Converts the function into a class

// Q5. What does Object.create(Employee.prototype) do?
// A. Copies Employee's name and salary
// B. Creates a new Employee instance
// C. Creates an object whose prototype is Employee.prototype
// D. Calls Employee's constructor

// Q6. What does Employee.call(this, name, salary) do?
// A. Creates a separate Employee object
// B. Calls Employee with this set to current Developer object
// C. Connects the prototype chain
// D. Converts Developer into a class

// Q7. Why do we write
//     Developer.prototype.constructor = Developer?
// A. To connect the prototype chain
// B. To copy all Employee methods
// C. To restore the constructor reference to Developer
// D. To create a Developer instance

// Q8. Which keyword is used for class inheritance?
// A. inherit
// B. extends
// C. prototype
// D. create

// Q9. What does super() do?
// A. Calls the parent class constructor
// B. Deletes the parent class
// C. Creates a prototype manually
// D. Calls every parent method

// Q10. What happens if Developer.prototype is not connected
//      to Employee.prototype and showDetails exists only
//      on Employee.prototype?
// A. It works normally
// B. It returns false
// C. It throws a TypeError when called
// D. It creates showDetails automatically


// ============================================================
// DAY 11 - ANSWERS AND EXPLANATIONS
// ============================================================

// Q1: B
// A prototype is an object another object can inherit from.

// Q2: C
// JavaScript searches the prototype chain.

// Q3: A
// Student.prototype is shared by Student instances.

// Q4: B
// new creates an object, links its prototype,
// calls the constructor with this set to that object,
// and returns the object.

// Q5: C
// Object.create() creates an object with the given prototype.
// It does not call Employee.

// Q6: B
// call() invokes Employee with the current Developer object
// as this, initializing name and salary on that object.

// Q7: C
// It restores the constructor reference after replacing
// Developer.prototype.

// Q8: B
// extends creates class inheritance.

// Q9: A
// super() calls the parent class constructor.
// In a child constructor, call it before using this.

// Q10: C
// Without the prototype connection, the inherited method
// cannot be found. Calling it throws a TypeError.


// ============================================================
// END OF DAY 11
// ============================================================
