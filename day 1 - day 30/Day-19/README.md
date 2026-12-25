# Day 19 – JavaScript Modules

## Overview

Today I learned about **JavaScript Modules**, including named exports, named imports, default exports, dynamic imports, module scope, strict mode, and module organization.

I also built a practical **Product Management System** using JavaScript ES Modules.

## Topics Covered

### 1. What are JavaScript Modules?
- Modules allow us to organize JavaScript code into separate files.
- `export` shares code between files.
- `import` uses code from other files.

### 2. Why Do We Use Modules?
- Code reusability
- Better code organization
- Maintainability
- Avoiding global scope pollution
- Easier project management

### 3. Named Export

```js
export const name = "Krish";

export function greet() {
  return "Hello";
}
```

### 4. Named Import

```js
import { name, greet } from "./user.js";
```

### 5. Default Export

```js
export default function welcome() {
  return "Welcome!";
}
```

### 6. Default Import

```js
import welcome from "./user.js";
```

### 7. Named Export vs Default Export

| Named Export | Default Export |
|---|---|
| Multiple exports allowed | Only one default export |
| Uses `{}` during import | No `{}` during import |
| Import name must match unless aliased | Import name can be changed |

### 8. Renaming Imports and Exports

```js
import { name as userName } from "./user.js";
```

The `as` keyword creates an alias.

### 9. Import Everything

```js
import * as math from "./math.js";

console.log(math.add(10, 20));
```

Imports all named exports into one namespace object.

### 10. Dynamic Import

```js
async function loadModule() {
  const math = await import("./math.js");

  console.log(math.add(10, 20));
}
```

Dynamic import returns a Promise and loads a module when needed.

### 11. Module Scope and Strict Mode

- Every JavaScript module has its own scope.
- Variables are not automatically shared between modules.
- Modules automatically run in strict mode.
- Export and import are used to share code.

### 12. Practical Project – Product Management System

**Project Structure**

```text
day-19/
│
├── index.html
├── app.js
│
├── data/
│   └── products.js
│
└── utils/
    └── helpers.js
```

**products.js**

```js
export const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Keyboard", price: 1500 }
];
```

**helpers.js**

```js
export function calculateTotal(products) {
  return products.reduce((total, product) => {
    return total + product.price;
  }, 0);
}

export function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

export function getProductNames(products) {
  return products.map(product => product.name);
}
```

**app.js**

```js
import { products } from "./data/products.js";

import {
  calculateTotal,
  formatPrice,
  getProductNames
} from "./utils/helpers.js";

console.log("PRODUCT LIST");

products.forEach(product => {
  console.log(
    product.name + " : " + formatPrice(product.price)
  );
});

const total = calculateTotal(products);

console.log("Total:", formatPrice(total));

console.log("Product Names:", getProductNames(products));
```

**index.html**

```html
<!DOCTYPE html>
<html>
<head>
  <title>Product Management</title>
</head>
<body>
  <h1>Product Management System</h1>

  <script type="module" src="./app.js"></script>
</body>
</html>
```

**Expected Output**

```text
PRODUCT LIST

Laptop : ₹50,000
Mobile : ₹20,000
Keyboard : ₹1,500

Total: ₹71,500

Product Names: ["Laptop", "Mobile", "Keyboard"]
```

Run this project using VS Code Live Server or another local development server.

## Important Interview Questions

**Q1. What are JavaScript modules?**

Modules are separate JavaScript files that allow us to organize and reuse code.

**Q2. What is the difference between named and default exports?**

Named exports allow multiple exports and use curly braces during import. Default exports allow one default export per module and do not require curly braces.

**Q3. What is dynamic import?**

Dynamic import loads a module when needed and returns a Promise.

**Q4. What is module scope?**

Variables and functions declared inside a module are not automatically accessible outside that module.

**Q5. Do JavaScript modules use strict mode?**

Yes. JavaScript modules automatically run in strict mode.

**Q6. What does `import * as` do?**

It imports all named exports into a namespace object.

**Q7. What is the purpose of the `as` keyword?**

It creates an alias for an imported or exported name.

## Day 19 Learning Summary

- JavaScript Modules
- Named Export and Import
- Default Export and Import
- Named vs Default Export
- Renaming Imports and Exports
- Import Everything (`* as`)
- Dynamic Import
- Module Scope
- Strict Mode
- Practical Module Project

## Conclusion

Today I completed JavaScript Day 19 and learned how to organize JavaScript applications using ES Modules.

I am now ready to begin learning **React.js**, while continuing to improve my JavaScript skills through practice.

**Next: Day 20 – React Introduction, Installation, Vite and Project Structure.** 🚀