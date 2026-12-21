# Day 17 – JavaScript Classes and Object-Oriented Programming (OOP)

## Overview

Today I learned about Object-Oriented Programming (OOP) in JavaScript, including classes, objects, constructors, the `this` keyword, instance methods, static methods, inheritance, `super`, method overriding, encapsulation, getters, and setters.

I also built a practical **Employee Management System** using JavaScript classes and OOP concepts.

---

## Lesson 1 – Introduction to OOP

### What is OOP?

OOP stands for Object-Oriented Programming.

It is a programming approach where we organize code using objects and classes.

### Example

```javascript
const student = {
  name: "Krish",
  age: 22,
  course: "MERN Stack",

  study() {
    console.log(`${this.name} is studying`);
  },

  showDetails() {
    console.log(this.name, this.age, this.course);
  }
};

student.study();
student.showDetails();
```

**Output:**

```text
Krish is studying
Krish 22 MERN Stack
```

### Four Pillars of OOP

1. Encapsulation – Protecting data.
2. Inheritance – Reusing properties and methods.
3. Polymorphism – Different implementations of the same interface.
4. Abstraction – Hiding unnecessary implementation details.

---

## Lesson 2 – Classes and Objects

### What is a Class?

A class is a blueprint or template used to create objects.

### What is an Object?

An object is an instance of a class.

### Example

```javascript
class Student {
  showDetails() {
    console.log("Student details");
  }
}

const student1 = new Student();
const student2 = new Student();

student1.showDetails();
student2.showDetails();

console.log(student1 instanceof Student); // true
```

**Output:**

```text
Student details
Student details
true
```

### Important Points

- A class defines properties and methods.
- An object is created using the `new` keyword.
- One class can create multiple objects.
- Each object has its own instance properties.

---

## Lesson 3 – Constructors

### What is a Constructor?

A constructor is a special method that runs automatically when a new object is created using the `new` keyword.

It is mainly used to initialize object properties.

### Example

```javascript
class Student {
  constructor(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
  }

  showDetails() {
    console.log(`${this.name} - ${this.age} - ${this.course}`);
  }
}

const student1 = new Student("Krish", 22, "MERN Stack");
const student2 = new Student("Rahul", 23, "React");

student1.showDetails();
student2.showDetails();
```

**Output:**

```text
Krish - 22 - MERN Stack
Rahul - 23 - React
```

### Important Points

- The constructor name must be `constructor`.
- It executes automatically when an instance is created.
- A class can have only one constructor.
- If no constructor is defined, JavaScript provides a default constructor.

---

## Lesson 4 – `this` Keyword in Classes

### What is `this`?

Inside a regular class instance method, `this` refers to the object through which the method is called.

### Example

```javascript
class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  showDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Age: ${this.age}`);
  }
}

const student1 = new Student("Krish", 22);
const student2 = new Student("Rahul", 23);

student1.showDetails();
student2.showDetails();
```

**Output:**

```text
Name: Krish
Age: 22
Name: Rahul
Age: 23
```

### Important Points

- `this.name` accesses the current object's name.
- `this.age` accesses the current object's age.
- The value of `this` in a regular method depends on how the method is called.
- Arrow functions capture `this` lexically.

---

## Lesson 5 – Instance Methods

### What are Instance Methods?

Instance methods are methods that belong to objects created from a class.

They are normally called using an object.

### Example

```javascript
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  showDetails() {
    console.log(`${this.name} earns ₹${this.salary}`);
  }

  calculateBonus() {
    return this.salary * 0.10;
  }
}

const employee1 = new Employee("Krish", 50000);

employee1.showDetails();

console.log(employee1.calculateBonus());
```

**Output:**

```text
Krish earns ₹50000
5000
```

### Important Points

- Instance methods are called using objects.
- They can access instance properties using `this`.
- Regular class methods are stored on the class prototype and shared between instances.

---

## Lesson 6 – Static Methods

### What are Static Methods?

Static methods belong to the class itself, not to individual objects.

They are called using the class name.

### Example

```javascript
class MathOperations {
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}

console.log(MathOperations.add(10, 20));
console.log(MathOperations.multiply(5, 4));
```

**Output:**

```text
30
20
```

### Important Points

- Static methods use the `static` keyword.
- They are called using the class name.
- They cannot be called directly through an instance.
- Static methods are useful for utility functions.

### Real-World Example

```javascript
class Product {
  static calculateTax(price) {
    return price * 0.18;
  }
}

console.log(Product.calculateTax(1000)); // 180
```

---

## Lesson 7 – Inheritance (`extends`)

### What is Inheritance?

Inheritance allows a child class to reuse properties and methods from a parent class.

### Example

```javascript
class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    console.log(`${this.name} is eating`);
  }
}

class Dog extends Animal {
  bark() {
    console.log(`${this.name} is barking`);
  }
}

const dog1 = new Dog("Tommy");

dog1.eat();
dog1.bark();
```

**Output:**

```text
Tommy is eating
Tommy is barking
```

### Important Points

- `extends` creates a class inheritance relationship.
- The parent class provides reusable functionality.
- The child class can define its own methods.
- A JavaScript class can directly extend only one class.

---

## Lesson 8 – `super` Keyword

### What is `super`?

The `super` keyword allows a child class to access its parent class constructor and methods.

### Example 1 – Calling Parent Constructor

```javascript
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
}

class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary);

    this.department = department;
  }

  showDetails() {
    console.log(this.name);
    console.log(this.salary);
    console.log(this.department);
  }
}

const manager = new Manager("Krish", 60000, "IT");

manager.showDetails();
```

**Output:**

```text
Krish
60000
IT
```

### Example 2 – Calling Parent Method

```javascript
class Employee {
  showRole() {
    console.log("I am an employee");
  }
}

class Developer extends Employee {
  showRole() {
    super.showRole();

    console.log("I am a developer");
  }
}

const developer = new Developer();

developer.showRole();
```

**Output:**

```text
I am an employee
I am a developer
```

### Important Points

- `super()` calls the parent constructor.
- `super.methodName()` calls a parent method.
- In a derived constructor, `super()` must be called before accessing `this`.

---

## Lesson 9 – Method Overriding

### What is Method Overriding?

Method overriding happens when a child class defines a method with the same name as a method in its parent class.

### Example

```javascript
class Animal {
  sound() {
    console.log("Animal makes a sound");
  }
}

class Dog extends Animal {
  sound() {
    console.log("Dog barks");
  }
}

const animal = new Animal();
const dog = new Dog();

animal.sound();
dog.sound();
```

**Output:**

```text
Animal makes a sound
Dog barks
```

### Real-World Example

```javascript
class Payment {
  processPayment(amount) {
    console.log(`Processing payment of ₹${amount}`);
  }
}

class CreditCard extends Payment {
  processPayment(amount) {
    console.log(`Paid ₹${amount} using Credit Card`);
  }
}

class UPI extends Payment {
  processPayment(amount) {
    console.log(`Paid ₹${amount} using UPI`);
  }
}

const payment1 = new CreditCard();
const payment2 = new UPI();

payment1.processPayment(2000);
payment2.processPayment(1500);
```

**Output:**

```text
Paid ₹2000 using Credit Card
Paid ₹1500 using UPI
```

### Important Points

- The child class provides its own implementation.
- The overridden method takes priority when called on a child instance.
- `super` can be used to call the parent implementation.
- JavaScript does not support traditional method overloading based on parameter signatures.

---

## Lesson 10 – Encapsulation

### What is Encapsulation?

Encapsulation means protecting an object's internal data and controlling how it is accessed or modified.

JavaScript supports private class fields using `#`.

### Example

```javascript
class BankAccount {
  #balance;

  constructor(balance) {
    this.#balance = balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log("Amount deposited successfully");
    } else {
      console.log("Invalid deposit amount");
    }
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(5000);

account.deposit(2000);

console.log(account.getBalance());
```

**Output:**

```text
Amount deposited successfully
7000
```

### Important Points

- `#balance` is a private field.
- Private fields cannot be accessed directly outside their class.
- Public methods can provide controlled access.
- Validation helps prevent invalid data changes.

---

## Lesson 11 – Getters and Setters

### What is a Getter?

A getter reads and returns a property value.

### What is a Setter?

A setter updates a property value and can validate the new value.

### Example

```javascript
class Product {
  #price;

  constructor(price) {
    this.#price = price;
  }

  get price() {
    return this.#price;
  }

  set price(newPrice) {
    if (newPrice > 0) {
      this.#price = newPrice;
    } else {
      console.log("Price must be greater than zero");
    }
  }
}

const product = new Product(1000);

console.log(product.price);

product.price = 1500;

console.log(product.price);

product.price = -500;
```

**Output:**

```text
1000
1500
Price must be greater than zero
```

### Important Points

- `get` defines a getter.
- `set` defines a setter.
- A getter is accessed like a property.
- A setter is assigned like a property.
- Getters and setters help implement controlled access to data.

---

## Lesson 12 – Practical OOP Project: Employee Management System

### Project Description

Build a simple Employee Management System using JavaScript classes and OOP concepts.

### Concepts Used

- Classes and objects
- Constructors
- `this` keyword
- Instance methods
- Static methods
- Inheritance
- `super`
- Method overriding
- Encapsulation
- Getters and setters

### Complete Code

```javascript
// ==========================================
// EMPLOYEE MANAGEMENT SYSTEM
// ==========================================

// Parent Class
class Employee {
  #salary;

  constructor(name, salary) {
    this.name = name;
    this.#salary = salary;
  }

  get salary() {
    return this.#salary;
  }

  set salary(newSalary) {
    if (newSalary > 0) {
      this.#salary = newSalary;
    } else {
      console.log("Invalid salary");
    }
  }

  showDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`Salary: ₹${this.#salary}`);
  }

  calculateBonus() {
    return this.#salary * 0.10;
  }

  static companyName() {
    return "Tech Solutions";
  }
}

// Child Class
class Developer extends Employee {
  constructor(name, salary, language) {
    super(name, salary);

    this.language = language;
  }

  showDetails() {
    super.showDetails();

    console.log(`Language: ${this.language}`);
  }

  writeCode() {
    console.log(`${this.name} is coding in ${this.language}`);
  }
}

// Another Child Class
class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary);

    this.department = department;
  }

  showDetails() {
    super.showDetails();

    console.log(`Department: ${this.department}`);
  }

  manageTeam() {
    console.log(`${this.name} is managing the team`);
  }
}

// Create Objects
const developer1 = new Developer(
  "Krish",
  50000,
  "JavaScript"
);

const manager1 = new Manager(
  "Rahul",
  70000,
  "IT"
);

// Display Developer Details
console.log("----- DEVELOPER DETAILS -----");

developer1.showDetails();

console.log("Bonus:", developer1.calculateBonus());

developer1.writeCode();

// Display Manager Details
console.log("\n----- MANAGER DETAILS -----");

manager1.showDetails();

console.log("Bonus:", manager1.calculateBonus());

manager1.manageTeam();

// Update Salary Using Setter
developer1.salary = 60000;

console.log("\nUpdated Salary:", developer1.salary);

// Static Method
console.log("\nCompany:", Employee.companyName());
```

### Expected Output

```text
----- DEVELOPER DETAILS -----
Name: Krish
Salary: ₹50000
Language: JavaScript
Bonus: 5000
Krish is coding in JavaScript

----- MANAGER DETAILS -----
Name: Rahul
Salary: ₹70000
Department: IT
Bonus: 7000
Rahul is managing the team

Updated Salary: 60000

Company: Tech Solutions
```

---

# Day 17 – Interview Questions

### Q1. What is OOP?

OOP is a programming approach that organizes code using objects and classes.

### Q2. What is the difference between a class and an object?

A class is a blueprint, while an object is an instance of that class.

### Q3. What is a constructor?

A constructor is a special method that runs automatically when an object is created using `new`.

### Q4. What is the purpose of `this`?

`this` refers to the current receiver in a regular instance method call.

### Q5. What are instance methods?

Methods that are called through class instances.

### Q6. What are static methods?

Methods that belong to the class itself and are called using the class name.

### Q7. What is inheritance?

Inheritance allows a child class to reuse properties and methods from a parent class.

### Q8. What is the purpose of `super`?

It calls the parent constructor or accesses parent methods.

### Q9. What is method overriding?

It happens when a child class provides its own implementation of a parent method.

### Q10. What is encapsulation?

It protects internal data and controls how that data is accessed or modified.

### Q11. What are getters and setters?

Getters read property values, while setters update property values with optional validation.

### Q12. How do you create a private field in JavaScript?

Use the `#` symbol before the field name.

Example:

```javascript
class User {
  #password;
}
```

---

# Day 17 – JavaScript OOP Quiz

**Total Questions: 15**

**Passing Score: 12/15 (80%)**

Try answering without looking at the lessons.

### Q1. What does OOP stand for?

A. Object Oriented Programming  
B. Object Original Programming  
C. Only Object Programming  
D. Operational Object Programming  

### Q2. What is a class in JavaScript?

A. An object instance  
B. A blueprint for creating objects  
C. A function that deletes objects  
D. A variable  

### Q3. Which keyword creates an object from a class?

A. create  
B. object  
C. new  
D. instance  

### Q4. When does a constructor execute?

A. When the class is declared  
B. When an object is created using `new`  
C. When a method is deleted  
D. When a static method executes  

### Q5. In `student.showDetails()`, what does `this` normally refer to inside a regular instance method?

A. The parent class  
B. The global object  
C. The `student` object  
D. The constructor function only  

### Q6. How do you call a static method?

A. `object.method()`  
B. `ClassName.method()`  
C. `new.method()`  
D. `this.static()`  

### Q7. Which keyword is used for inheritance?

A. inherit  
B. parent  
C. extends  
D. super  

### Q8. What is the purpose of `super()`?

A. Calls the parent constructor  
B. Creates a static method  
C. Deletes the parent class  
D. Creates a new class  

### Q9. What happens in method overriding?

A. Parent method is deleted  
B. Child class defines its own implementation of a parent method  
C. All methods become static  
D. Object gets destroyed  

### Q10. Which syntax creates a private field?

A. `_balance`  
B. `private balance`  
C. `#balance`  
D. `this.balance()`  

### Q11. What is encapsulation?

A. Deleting objects  
B. Protecting internal data and controlling access  
C. Creating multiple classes  
D. Repeating code  

### Q12. How do you invoke a getter named `price`?

A. `product.price()`  
B. `product.get price`  
C. `product.price`  
D. `get.product.price()`  

### Q13. How do you invoke a setter named `price`?

A. `product.price(1500)`  
B. `product.price = 1500`  
C. `set.product.price(1500)`  
D. `product.setPrice()`  

### Q14. What will be the output?

```javascript
class Animal {
  sound() {
    console.log("Animal sound");
  }
}

class Dog extends Animal {
  sound() {
    console.log("Bark");
  }
}

const dog = new Dog();

dog.sound();
```

A. Animal sound  
B. Bark  
C. Both outputs  
D. Error  

### Q15. What will be the output?

```javascript
class Employee {
  constructor(name) {
    this.name = name;
  }

  showName() {
    return this.name;
  }
}

class Developer extends Employee {
  constructor(name, language) {
    super(name);
    this.language = language;
  }
}

const dev = new Developer("Krish", "JavaScript");

console.log(dev.showName());
console.log(dev.language);
```

A. undefined, undefined  
B. Krish, JavaScript  
C. Error  
D. Employee, Developer  

---

## Answer Sheet

Write your answers in this format:

```text
Day 17 Quiz Answers:

Q1: A
Q2: B
Q3: C
Q4: B
Q5: C
Q6: B
Q7: C
Q8: A
Q9: B
Q10: C
Q11: B
Q12: C
Q13: B
Q14: B
Q15: B
```

*The answers above are only an example format. Solve the quiz yourself before submitting.*

---

## Day 17 Completion Checklist

- [ ] Introduction to OOP
- [ ] Classes and Objects
- [ ] Constructors
- [ ] `this` Keyword
- [ ] Instance Methods
- [ ] Static Methods
- [ ] Inheritance (`extends`)
- [ ] `super` Keyword
- [ ] Method Overriding
- [ ] Encapsulation
- [ ] Getters and Setters
- [ ] Practical OOP Project
- [ ] Interview Questions
- [ ] Complete 15-Question Quiz

---

## What I Learned Today

Today I learned how JavaScript classes and OOP help organize code, reuse functionality, protect data, and build maintainable applications.

I also practiced inheritance, encapsulation, polymorphism through method overriding, and abstraction as an OOP concept.

**Day 17 Completed – JavaScript Classes and OOP.**