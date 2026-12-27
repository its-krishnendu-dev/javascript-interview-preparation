# Day 21 – React JSX, Expressions and JSX Rules

## Overview

Today I learned about JSX (JavaScript XML), why React uses JSX, JSX vs HTML, JavaScript expressions, ternary operators, function calls inside JSX, inline styling, JSX rules, React Fragments, and rendering lists using `map()`.

I also built a practical **User Profile Card** using React JSX.

---

## Lesson 1 – What is JSX?

JSX stands for **JavaScript XML**.

It allows us to write HTML-like syntax inside JavaScript when building React user interfaces.

### Example

```jsx
function App() {
  return <h1>Hello React!</h1>;
}

export default App;
```

### Output

```text
Hello React!
```

### Important Points

- JSX makes React code easier to read.
- JSX looks similar to HTML.
- JSX is transformed into JavaScript.
- JSX is commonly used to describe React UI.

### Real-World Example

JSX is used to create:

- Navigation bars
- Login forms
- Product cards
- User profile cards
- Dashboard layouts

---

## Lesson 2 – Why Do We Use JSX?

JSX makes React code easier to read, write, and maintain.

### Without JSX

```jsx
function App() {
  return React.createElement("h1", null, "Welcome to React");
}
```

### With JSX

```jsx
function App() {
  return <h1>Welcome to React</h1>;
}
```

Both examples create the same UI.

### Benefits of JSX

1. Easy to understand.
2. Easy to maintain.
3. HTML-like syntax.
4. Supports JavaScript expressions.
5. Makes UI development convenient.

### Interview Question

**Q: Is JSX mandatory in React?**

Answer: No. JSX is optional. React applications can also be created using `React.createElement()`, but JSX makes the code easier to read and maintain.

---

## Lesson 3 – JSX vs HTML

JSX looks similar to HTML, but some attributes have different names.

| HTML       | JSX         |
| ---------- | ----------- |
| `class`    | `className` |
| `for`      | `htmlFor`   |
| `onclick`  | `onClick`   |
| `tabindex` | `tabIndex`  |

### Example

```jsx
function App() {
  return (
    <div className="container">
      <label htmlFor="username">Username</label>

      <input id="username" />

      <button onClick={() => alert("Hello!")}>Click Me</button>
    </div>
  );
}

export default App;
```

### Real-World Example

In a registration form, we use `className` for CSS styling and `htmlFor` to associate a label with an input.

### Interview Question

**Q: Why do we use `className` instead of `class`?**

Answer: React uses `className` as the JSX property for specifying CSS classes on elements.

---

## Lesson 4 – JavaScript Expressions Inside JSX

We use curly braces `{}` to write JavaScript expressions inside JSX.

### Example

```jsx
function App() {
  const name = "Krish";
  const age = 22;

  return (
    <div>
      <h1>Hello, {name}</h1>
      <p>Age: {age}</p>
      <p>Next year: {age + 1}</p>
    </div>
  );
}

export default App;
```

### Output

```text
Hello, Krish
Age: 22
Next year: 23
```

### Expressions We Can Use

- Variables
- Arithmetic operations
- Ternary operators
- Function calls
- Array methods such as `map()`

### Important

We cannot directly write JavaScript statements such as `if`, `for`, or variable declarations inside JSX expressions.

---

## Lesson 5 – Ternary Operator in JSX

A ternary operator is used to check a condition and return one of two values.

### Syntax

```javascript
condition ? valueIfTrue : valueIfFalse;
```

### Example

```jsx
function App() {
  const age = 22;

  return <h1>{age >= 18 ? "Adult" : "Minor"}</h1>;
}

export default App;
```

### Output

```text
Adult
```

### Real-World Example – Login Status

```jsx
function App() {
  const isLoggedIn = true;

  return <h1>{isLoggedIn ? "Welcome Back!" : "Please Login"}</h1>;
}

export default App;
```

If `isLoggedIn` is true, the output is `Welcome Back!`.

If false, the output is `Please Login`.

---

## Lesson 6 – Function Calls Inside JSX

We can call JavaScript functions inside JSX using curly braces.

### Example

```jsx
function App() {
  function greet() {
    return "Welcome to React!";
  }

  return <h1>{greet()}</h1>;
}

export default App;
```

### Output

```text
Welcome to React!
```

### Real-World Example – Product Price Calculation

```jsx
function Product() {
  const price = 1000;
  const discount = 200;

  function calculatePrice() {
    return price - discount;
  }

  return (
    <div>
      <h2>Headphones</h2>
      <p>Original Price: ₹{price}</p>
      <p>Discount: ₹{discount}</p>
      <h3>Final Price: ₹{calculatePrice()}</h3>
    </div>
  );
}

export default Product;
```

### Output

```text
Headphones
Original Price: ₹1000
Discount: ₹200
Final Price: ₹800
```

---

## Lesson 7 – JSX Attributes and Inline Styling

JSX uses JavaScript objects for inline styling.

### Example

```jsx
function App() {
  return <h1 style={{ color: "red", fontSize: "30px" }}>Hello React!</h1>;
}

export default App;
```

### Understanding Double Curly Braces

```jsx
style={{ color: "red" }}
```

- Outer `{}` means JavaScript expression.
- Inner `{}` means JavaScript object.

### Real-World Example – Profile Card

```jsx
function Profile() {
  const cardStyle = {
    backgroundColor: "lightblue",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
  };

  return (
    <div style={cardStyle}>
      <h2>Krish</h2>
      <p>Frontend Developer</p>
      <button style={{ backgroundColor: "green", color: "white" }}>
        View Profile
      </button>
    </div>
  );
}

export default Profile;
```

### Important Points

- CSS property names use camelCase.
- Inline styles are JavaScript objects.
- CSS values can be strings such as `"20px"` or `"red"`.

---

## Lesson 8 – JSX Rules

### Rule 1 – Return One Root Element

Incorrect:

```jsx
return (
  <h1>Hello</h1>
  <p>Welcome</p>
);
```

Correct:

```jsx
return (
  <div>
    <h1>Hello</h1>
    <p>Welcome</p>
  </div>
);
```

### Rule 2 – Close Every Element

Correct:

```jsx
<img src="photo.jpg" alt="Profile" />
<input type="text" />
```

### Rule 3 – Use camelCase Attributes

```jsx
<button onClick={handleClick}>Click Me</button>
```

### Rule 4 – Use Curly Braces for JavaScript

```jsx
const name = "Krish";

return <h1>Hello {name}</h1>;
```

### Interview Question

**Q: Why must JSX return one root element?**

Answer: JSX requires a single root element for the returned structure. We can use a parent element or React Fragment to group multiple elements.

---

## Lesson 9 – React Fragment

React Fragment allows us to group multiple JSX elements without creating an additional DOM element.

### Example

```jsx
function App() {
  return (
    <>
      <h1>Hello React</h1>
      <p>Welcome to React</p>
    </>
  );
}

export default App;
```

### Fragment vs Div

| Fragment                      | Div                           |
| ----------------------------- | ----------------------------- |
| Does not create a DOM element | Creates a DOM element         |
| Groups JSX elements           | Groups JSX elements           |
| Avoids unnecessary wrappers   | Can affect layout and styling |

### Interview Question

**Q: Why do we use React Fragment?**

Answer: We use React Fragments to group multiple JSX elements without adding an unnecessary DOM node.

---

## Lesson 10 – Rendering Lists Using map()

The `map()` method is a JavaScript array method.

It processes each array item and returns a new array.

### Example

```jsx
const skills = ["HTML", "CSS", "React"];

const result = skills.map((skill) => {
  return skill;
});

console.log(result);
```

### Output

```javascript
["HTML", "CSS", "React"];
```

### Rendering Lists in React

```jsx
function App() {
  const skills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <ul>
      {skills.map((skill, index) => (
        <li key={index}>{skill}</li>
      ))}
    </ul>
  );
}

export default App;
```

### Understanding Each Part

| Code      | Meaning                         |
| --------- | ------------------------------- |
| `skills`  | Array of skills                 |
| `map()`   | Processes each array item       |
| `skill`   | Current array item              |
| `index`   | Current item's index            |
| `key`     | Helps React identify list items |
| `{skill}` | Displays the current skill      |

### Real-World Example – E-commerce Products

```jsx
function ProductList() {
  const products = ["iPhone", "Samsung", "OnePlus"];

  return (
    <ul>
      {products.map((product, index) => (
        <li key={index}>{product}</li>
      ))}
    </ul>
  );
}

export default ProductList;
```

### Important Interview Point

Use a unique and stable ID for list keys whenever possible instead of using an array index.

---

# Practical Project – User Profile Card

## Project Description

I created a React User Profile Card using JSX.

The profile card displays:

- User name
- Job role
- Age
- Skills
- Login status
- View Profile button

## Complete Code – App.jsx

```jsx
function App() {
  const user = {
    name: "Krish",
    role: "Frontend Developer",
    age: 22,
    isLoggedIn: true,
    skills: ["HTML", "CSS", "JavaScript", "React"],
  };

  return (
    <div className="profile-card">
      <h1>{user.name}</h1>
      <h2>{user.role}</h2>
      <h2>Age: {user.age}</h2>

      <h3>My Skills</h3>

      <ul>
        {user.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <p>{user.isLoggedIn ? "Online" : "Offline"}</p>

      <button onClick={() => alert("Profile Opened")}>View Profile</button>
    </div>
  );
}

export default App;
```

## Concepts Used in the Project

| Concept                | Implementation      |
| ---------------------- | ------------------- |
| JSX                    | HTML-like syntax    |
| JavaScript expressions | `{user.name}`       |
| JavaScript object      | `user`              |
| JavaScript array       | `user.skills`       |
| map()                  | `user.skills.map()` |
| List rendering         | `<li>` elements     |
| Ternary operator       | Login status        |
| Event handling         | `onClick`           |
| JSX attributes         | `className`         |
| Component naming       | `App`               |

---

# Interview Questions – Day 21

1. What is JSX?
2. Is JSX mandatory in React?
3. Why do we use `className` instead of `class`?
4. What is the purpose of curly braces in JSX?
5. What is a React Fragment?
6. Can we write an `if` statement directly inside JSX?
7. Why must JSX return one root element?
8. How do we write inline CSS in JSX?
9. Can we call JavaScript functions inside JSX?
10. What is the purpose of the `key` prop when rendering lists?

---

# Day 21 – Final Quiz

**Total Questions: 10**

1. What does JSX stand for?
2. Why do developers use JSX?
3. Which attribute is correct for CSS classes in JSX?
4. What will `{price + 500}` display if price is 1000?
5. What does a ternary operator display when its condition is false?
6. How do we call a JavaScript function inside JSX?
7. Which syntax is correct for JSX inline styling?
8. Why must JSX have one root element?
9. What is the main benefit of React Fragment?
10. What is the purpose of the `key` prop when rendering lists?

---

# Day 21 – Summary

Today I learned:

- JSX and its purpose.
- JSX vs HTML.
- JavaScript expressions inside JSX.
- Ternary operators.
- Function calls inside JSX.
- Inline styling.
- JSX rules.
- React Fragments.
- Rendering arrays using `map()`.
- React list keys.
- Building a User Profile Card.

**Day 21 Completed Successfully!**

Next: Day 22 – React Components and Functional Components.
