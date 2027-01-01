# DAY 23 – REACT PROPS

## React Day 4: Passing Data Between Components

---

## Lesson 1: What Are Props in React?

**Props** (properties) are used to pass data from a parent component to a child component.

### Example

```jsx
function Profile(props) {
  return <h2>Hello, {props.name}!</h2>;
}

function App() {
  return <Profile name="Krish" />;
}

export default App;
```

**Output:**

```text
Hello, Krish!
```

### Real-world use

A website can use one reusable profile component to display different users.

---

## Lesson 2: Props Destructuring

Destructuring lets us access props directly without writing `props.name` every time.

### Example

```jsx
function DeveloperCard({ name, role, experience }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>
      <p>{experience} years experience</p>
    </div>
  );
}

function App() {
  return (
    <DeveloperCard name="Krish" role="Frontend Developer" experience={2} />
  );
}

export default App;
```

**Output:**

```text
Krish
Frontend Developer
2 years experience
```

### Real-world use

Developer dashboards can display employee details using reusable cards.

---

## Lesson 3: Different Types of Props

React supports different data types as props.

| Type     | Example                    |
| -------- | -------------------------- |
| String   | `name="Krish"`             |
| Number   | `age={22}`                 |
| Boolean  | `isActive={true}`          |
| Array    | `skills={["HTML", "CSS"]}` |
| Object   | `user={{ name: "Krish" }}` |
| Function | `onClick={handleClick}`    |

### Real-world example

```jsx
function EmployeeCard({ name, age, skills, isActive }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Skills: {skills.join(", ")}</p>
      <p>{isActive ? "Active" : "Inactive"}</p>
    </div>
  );
}

function App() {
  return (
    <EmployeeCard
      name="Krish"
      age={22}
      skills={["HTML", "CSS", "JavaScript", "React"]}
      isActive={true}
    />
  );
}

export default App;
```

---

## Lesson 4: Default Props

Default values are used when a prop is missing or `undefined`.

### Example

```jsx
function ProductCard({
  name = "Unknown Product",
  price = 0,
  category = "General",
}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
      <p>Category: {category}</p>
    </div>
  );
}

function App() {
  return <ProductCard name="Laptop" />;
}

export default App;
```

**Output:**

```text
Laptop
Price: ₹0
Category: General
```

**Important:** A default parameter does not replace an explicitly passed `null`.

---

## Lesson 5: Props vs State

Props and State are two important React concepts.

| Props                                | State                           |
| ------------------------------------ | ------------------------------- |
| Passed from parent to child          | Managed inside a component      |
| Read-only in the receiving component | Updated using a setter          |
| Used to receive data                 | Used to manage changing data    |
| Parent controls the passed value     | Component manages its own state |

### Example

```jsx
import { useState } from "react";

function Profile({ name }) {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div>
      <h2>{name}</h2>

      <button onClick={() => setIsFollowing(!isFollowing)}>
        {isFollowing ? "Following" : "Follow"}
      </button>
    </div>
  );
}

function App() {
  return <Profile name="Krish" />;
}

export default App;
```

**Real-world use:**

- `name` comes from Props.
- `isFollowing` is managed using State.

---

## Lesson 6: Passing Props from Parent to Child

Props allow a parent component to send information to its child.

### Example

```jsx
function ProductCard({ name, price, category }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
      <p>Category: {category}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <ProductCard name="Laptop" price={55000} category="Electronics" />

      <ProductCard name="Mobile" price={20000} category="Electronics" />
    </div>
  );
}

export default App;
```

**Real-world use:** An ecommerce website can display many products using the same ProductCard component.

---

## Lesson 7: Passing Functions as Props

A parent can pass a function to a child through props.

This allows a child component to notify the parent when an action happens.

### Example

```jsx
function ProductCard({ name, onAddToCart }) {
  return (
    <div>
      <h2>{name}</h2>
      <button onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
}

function App() {
  function handleAddToCart() {
    alert("Product added to cart!");
  }

  return <ProductCard name="Laptop" onAddToCart={handleAddToCart} />;
}

export default App;
```

**Important:**

```jsx
onClick = { handleAddToCart };
```

Passes the function.

```jsx
onClick={handleAddToCart()}
```

Calls the function immediately during rendering.

---

## Lesson 8: Props Children

`children` is a special prop that contains the content placed between a component's opening and closing tags.

### Example

```jsx
function DashboardCard({ children }) {
  return <div className="dashboard-card">{children}</div>;
}

function App() {
  return (
    <DashboardCard>
      <h2>Welcome, Krish!</h2>
      <p>Frontend Developer Dashboard</p>
      <button>View Profile</button>
    </DashboardCard>
  );
}

export default App;
```

**Real-world use:** Reusable cards, modals, layouts, and panels.

---

## Lesson 9: Practical Project – Product Dashboard

### Project structure

```text
src/
├── components/
│   ├── ProductCard.jsx
│   └── DashboardCard.jsx
├── App.jsx
└── main.jsx
```

### ProductCard.jsx

```jsx
function ProductCard({ name, price, category, inStock, onAddToCart }) {
  return (
    <div className="product-card">
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
      <p>Category: {category}</p>

      <p>{inStock ? "Available" : "Out of Stock"}</p>

      <button disabled={!inStock} onClick={onAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
```

### DashboardCard.jsx

```jsx
function DashboardCard({ children }) {
  return <div className="dashboard-card">{children}</div>;
}

export default DashboardCard;
```

### App.jsx

```jsx
import { useState } from "react";
import ProductCard from "./components/ProductCard";
import DashboardCard from "./components/DashboardCard";

function App() {
  const [cartCount, setCartCount] = useState(0);

  function handleAddToCart() {
    setCartCount((prev) => prev + 1);
  }

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      category: "Electronics",
      inStock: true,
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000,
      category: "Electronics",
      inStock: true,
    },
    {
      id: 3,
      name: "Headphones",
      price: 2500,
      category: "Accessories",
      inStock: false,
    },
  ];

  return (
    <div>
      <DashboardCard>
        <h1>Product Dashboard</h1>
        <h3>Cart Items: {cartCount}</h3>
      </DashboardCard>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          category={product.category}
          inStock={product.inStock}
          onAddToCart={handleAddToCart}
        />
      ))}
    </div>
  );
}

export default App;
```

### Concepts used in this project

- Props
- Props Destructuring
- String and Number Props
- Boolean Props
- Function Props
- Props Children
- Parent and Child Components
- Component Reusability
- State (used to track cart count)

---

## Day 23 – Quick Revision

| No. | Topic             | Main Idea                                        |
| --- | ----------------- | ------------------------------------------------ |
| 1   | Props             | Pass data to child                               |
| 2   | Destructuring     | Access props directly                            |
| 3   | Types of Props    | String, Number, Array, Object, Boolean, Function |
| 4   | Default Props     | Provide fallback values                          |
| 5   | Props vs State    | Read-only input vs managed data                  |
| 6   | Parent to Child   | Send data using attributes                       |
| 7   | Function Props    | Pass actions to child                            |
| 8   | Props Children    | Pass nested content                              |
| 9   | Practical Project | Build reusable product cards                     |

---

## Day 23 – Interview Quiz (10 Questions)

**Q1. What are Props in React?**

A. To style components  
B. To pass data between components  
C. To create CSS  
D. To update the DOM

**Q2. Props are generally passed in which direction?**

A. Child to Parent  
B. Parent to Child  
C. Both directions automatically  
D. Browser to React

**Q3. Are Props read-only in the receiving component?**

A. Yes  
B. No  
C. Only strings are read-only  
D. Only numbers are read-only

**Q4. What is Props Destructuring?**

A. Removing props  
B. Converting props into CSS  
C. Extracting values directly from props  
D. Updating props

**Q5. Which is a correct way to pass a number prop?**

A. `age="22"`  
B. `age={22}`  
C. `age=(22)`  
D. `age:22`

**Q6. What is the purpose of default values in props?**

A. To delete missing props  
B. To provide fallback values  
C. To update the parent  
D. To stop rendering

**Q7. How can a parent pass a function to a child?**

A. `onClick={handleClick}`  
B. `onClick="handleClick"`  
C. `onClick={handleClick()}` always  
D. `function={false}`

**Q8. What does `children` represent?**

A. Child component's state  
B. Content inside component tags  
C. Parent component's name  
D. CSS properties

**Q9. Which Hook manages component state?**

A. useEffect  
B. useRef  
C. useState  
D. useMemo

**Q10. What is the main benefit of reusable components?**

A. More repeated code  
B. Less maintainable code  
C. Reuse UI and reduce duplication  
D. Remove all props

---

## Day 23 Completion Checklist

- [ ] Understand Props
- [ ] Understand Props Destructuring
- [ ] Understand Different Types of Props
- [ ] Understand Default Props
- [ ] Understand Props vs State
- [ ] Pass Props from Parent to Child
- [ ] Pass Functions as Props
- [ ] Understand Props Children
- [ ] Complete Product Dashboard Project
- [ ] Answer all 10 quiz questions.

**Day 23 Status: Props Completed**

**Next Day: Day 24 – React State and useState Hook**
