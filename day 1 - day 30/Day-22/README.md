# DAY 22 – REACT COMPONENTS

**Topic:** React Components, Functional Components, Reusability, Composition and Parent-Child Components.

## 🎯 Learning Objectives

By the end of Day 22, you will understand:

1. What are React Components?
2. Functional Components
3. Creating Components
4. Importing and Exporting Components
5. Component Reusability
6. Component Composition
7. Parent and Child Components
8. Practical Component Exercise

---

## LESSON 1 – What Are React Components?

A component is a reusable and independent piece of UI in React.

Examples:

- Navbar
- Header
- Footer
- Profile
- Sidebar

### Example

```jsx
function App() {
  return <h1>Hello Krish!</h1>;
}

export default App;
```

**Remember:** Components help divide a website into smaller pieces.

---

## LESSON 2 – Functional Components

A functional component is a JavaScript function that returns JSX.

### Example

```jsx
function Welcome() {
  return (
    <div>
      <h1>Welcome Krish!</h1>
      <p>Welcome to React learning.</p>
    </div>
  );
}

export default Welcome;
```

To use it in App.jsx:

```jsx
import Welcome from "./Welcome";

function App() {
  return <Welcome />;
}

export default App;
```

**Remember:** A functional component is a JavaScript function that returns UI.

---

## LESSON 3 – Creating Components

We can create separate files for different components.

### Navbar.jsx

```jsx
function Navbar() {
  return (
    <nav>
      <h1>My Portfolio</h1>
    </nav>
  );
}

export default Navbar;
```

### App.jsx

```jsx
import Navbar from "./Navbar";

function App() {
  return (
    <div>
      <Navbar />
    </div>
  );
}

export default App;
```

**Remember:** Keep components in separate files to organize your project.

---

## LESSON 4 – Importing and Exporting Components

**Export:** Makes a component available to another file.

**Import:** Brings an exported component into another file.

### Footer.jsx

```jsx
function Footer() {
  return <h3>© 2026 Krish Portfolio</h3>;
}

export default Footer;
```

### App.jsx

```jsx
import Footer from "./Footer";

function App() {
  return <Footer />;
}

export default App;
```

**Remember:** A default export is imported without curly braces.

---

## LESSON 5 – Component Reusability

Component reusability means creating a component once and using it multiple times.

### Profile.jsx

```jsx
function Profile() {
  return (
    <div>
      <h2>Krish</h2>
      <p>Frontend Developer</p>
    </div>
  );
}

export default Profile;
```

### App.jsx

```jsx
import Profile from "./Profile";

function App() {
  return (
    <div>
      <h1>Our Team</h1>

      <Profile />
      <Profile />
      <Profile />
    </div>
  );
}

export default App;
```

**Benefits:**

- Less duplicate code.
- Easy maintenance.
- Saves development time.
- Consistent UI.

**Remember:** Write once, reuse many times.

---

## LESSON 6 – Component Composition

Component composition means combining smaller components to build a larger UI.

### Example

```jsx
function Navbar() {
  return <h1>My Portfolio</h1>;
}

function Profile() {
  return <h2>Hello, I'm Krish!</h2>;
}

function Footer() {
  return <p>© 2026 My Portfolio</p>;
}

function App() {
  return (
    <div>
      <Navbar />
      <Profile />
      <Footer />
    </div>
  );
}

export default App;
```

**Remember:** Component composition is like combining building blocks to create a complete website.

---

## LESSON 7 – Parent and Child Components

A parent component renders another component inside itself.

A child component is rendered inside the parent.

### Example

```jsx
function Child() {
  return <h2>I am the Child Component</h2>;
}

function Parent() {
  return (
    <div>
      <h1>I am the Parent Component</h1>
      <Child />
    </div>
  );
}

export default Parent;
```

**Remember:**

- Parent = App
- Child = Header
- The component that renders another component is its parent.

---

## LESSON 8 – Practical Component Exercise

Let's create a simple portfolio using separate components.

### Project Structure

```text
src/
│
├── components/
│   ├── Header.jsx
│   ├── About.jsx
│   └── Footer.jsx
│
├── App.jsx
└── main.jsx
```

### Header.jsx

```jsx
function Header() {
  return <h1>Krish's Portfolio</h1>;
}

export default Header;
```

### About.jsx

```jsx
function About() {
  return (
    <div>
      <h2>About Me</h2>
      <p>I am a Frontend Developer.</p>
    </div>
  );
}

export default About;
```

### Footer.jsx

```jsx
function Footer() {
  return <p>© 2026 Krish</p>;
}

export default Footer;
```

### App.jsx

```jsx
import Header from "./components/Header";
import About from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Header />
      <About />
      <Footer />
    </div>
  );
}

export default App;
```

---

## 🧠 DAY 22 – QUICK REVISION

| Concept              | Meaning                           |
| -------------------- | --------------------------------- |
| Component            | Reusable piece of UI              |
| Functional Component | Function that returns JSX         |
| Creating Components  | Making separate UI components     |
| Export               | Making a component available      |
| Import               | Using an exported component       |
| Reusability          | Using a component multiple times  |
| Composition          | Combining smaller components      |
| Parent               | Component that renders another    |
| Child                | Component rendered inside another |

---

## 🎯 DAY 22 – INTERVIEW QUIZ (10 QUESTIONS)

**Q1. What is a React component?**

A. CSS file  
B. Reusable piece of UI  
C. Database  
D. HTML attribute

**Q2. Which function creates a functional component?**

A. `createHTML()`  
B. `makeComponent()`  
C. A JavaScript function returning JSX  
D. `componentCSS()`

**Q3. How do we render a component named Header?**

A. `<header>`  
B. `<Header />`  
C. `Header()` inside JSX  
D. `#Header`

**Q4. Which keyword is commonly used for a default export?**

A. `send`  
B. `export default`  
C. `return`  
D. `include`

**Q5. How do we import a default-exported Footer component?**

A. `include Footer`  
B. `import { Footer } from "./Footer"`  
C. `import Footer from "./Footer"`  
D. `require Footer`

**Q6. What is component reusability?**

A. Writing duplicate code  
B. Creating a component once and using it multiple times  
C. Removing components  
D. Using only one component

**Q7. What is component composition?**

A. Combining smaller components to build a larger UI  
B. Removing JSX  
C. Writing CSS only  
D. Deleting components

**Q8. What is a parent component?**

A. A component that renders another component  
B. A CSS selector  
C. A child component  
D. A JavaScript variable

**Q9. In this code, which is the child component?**

```jsx
function App() {
  return <Header />;
}
```

A. App  
B. Header  
C. Both  
D. Neither

**Q10. What is the main benefit of using components?**

A. More duplicate code  
B. Better organization and reusability  
C. No JavaScript needed  
D. No JSX needed

---

## ✅ DAY 22 COMPLETION CHECKLIST

- [ ] Understand React Components.
- [ ] Understand Functional Components.
- [ ] Create separate component files.
- [ ] Import and Export components.
- [ ] Understand Component Reusability.
- [ ] Understand Component Composition.
- [ ] Understand Parent and Child Components.
- [ ] Complete the Portfolio Exercise.
- [ ] Answer all 10 interview questions.

**DAY 22 COMPLETED – REACT COMPONENTS**

**Next Day:** DAY 23 – React Props, Props Destructuring and Reusable Components with Props.
