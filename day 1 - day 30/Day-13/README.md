
# Day 13 – JavaScript DOM Manipulation

## Overview

Today I learned about the Document Object Model (DOM) and how JavaScript interacts with HTML elements.

I practiced selecting elements, reading and changing content, modifying CSS, handling events, and creating or removing HTML elements.

I also built a practical To-Do List using DOM manipulation and event listeners.

## Topics Covered

1. What is DOM?
2. DOM Tree Structure
3. `getElementById()`
4. `getElementsByClassName()`
5. `getElementsByTagName()`
6. `querySelector()`
7. `querySelectorAll()`
8. `textContent` vs `innerHTML`
9. Changing CSS using JavaScript
10. Event Listeners
11. Creating and Removing Elements
12. Practical To-Do List Project

## Lessons and Coding Practice

### Lesson 1 – What is DOM?

DOM stands for Document Object Model.

The DOM represents an HTML document as a tree of objects. JavaScript uses the DOM to access, modify, add, and remove HTML elements.

Example HTML:

```html
<h1 id="heading">Hello Krish</h1>
```

JavaScript:

```javascript
const heading = document.getElementById("heading");

console.log(heading);
```

**Real-world use case:** Changing webpage content dynamically without manually editing HTML.

### Lesson 2 – DOM Tree Structure

Example HTML:

```html
<body>
  <div>
    <h1>Hello</h1>
    <p>Welcome</p>
  </div>
</body>
```

DOM relationships:

- `body` is the parent of `div`.
- `div` is a child of `body`.
- `h1` and `p` are children of `div`.
- `h1` and `p` are siblings.

**Real-world use case:** Selecting parent, child, or sibling elements when building interactive interfaces.

### Lesson 3 – getElementById()

Selects an element using its ID.

```javascript
const heading = document.getElementById("heading");

console.log(heading);

const missingElement = document.getElementById("wrongId");

console.log(missingElement);
```

**Output for missing element:**
```text
null
```

**Explanation:** Returns the matching element or `null` if no element exists with that ID.

### Lesson 4 – getElementsByClassName()

Selects all elements with a particular class.

```javascript
const titles = document.getElementsByClassName("title");

console.log(titles);
console.log(titles[0]);
console.log(titles[1]);
```

**Explanation:** Returns a live `HTMLCollection`.

### Lesson 5 – getElementsByTagName()

Selects elements using their tag name.

```javascript
const paragraphs = document.getElementsByTagName("p");

console.log(paragraphs);
console.log(paragraphs[0]);
```

**Explanation:** Returns a live `HTMLCollection` containing matching elements.

### Lesson 6 – querySelector()

Selects the first element matching a CSS selector.

```javascript
const firstHeading = document.querySelector("#heading");

const firstTitle = document.querySelector(".title");

const firstParagraph = document.querySelector("p");

console.log(firstHeading);
console.log(firstTitle);
console.log(firstParagraph);
```

**Explanation:** It supports CSS selectors such as IDs, classes, tags, and more complex selector combinations.

### Lesson 7 – querySelectorAll()

Selects all elements matching a CSS selector.

```javascript
const allTitles = document.querySelectorAll(".title");

console.log(allTitles);

allTitles.forEach((element) => {
  console.log(element.textContent);
});
```

**Explanation:** Returns a static `NodeList`. It can be iterated using `forEach()`.

### Lesson 8 – textContent vs innerHTML

**textContent:**

```javascript
const heading = document.getElementById("heading");

heading.textContent = "Welcome to JavaScript";

console.log(heading.textContent);
```

**innerHTML:**

```javascript
const container = document.getElementById("container");

container.innerHTML = "<p>Learning DOM Manipulation</p>";
```

**Difference:**

| textContent | innerHTML |
|---|---|
| Reads or changes text | Reads or changes HTML markup |
| Treats HTML tags as plain text | Parses HTML markup |
| Safer for inserting untrusted text | Can introduce XSS vulnerabilities with untrusted input |

**Important security note:** Never insert untrusted user input directly into `innerHTML`. Use `textContent` when you only need to display text.

**Real-world use case:** Displaying user messages safely or rendering trusted HTML templates.

### Lesson 9 – Changing CSS Using JavaScript

```javascript
const heading = document.getElementById("heading");

heading.style.color = "red";
heading.style.backgroundColor = "yellow";
heading.style.fontSize = "30px";

heading.classList.add("active");

heading.classList.remove("active");

heading.classList.toggle("active");

console.log(heading.classList.contains("active"));
```

**Explanation:**

| Method / Property | Purpose |
|---|---|
| `style` | Changes inline CSS styles |
| `classList.add()` | Adds a class |
| `classList.remove()` | Removes a class |
| `classList.toggle()` | Adds or removes a class |
| `classList.contains()` | Checks whether a class exists |

**Real-world use case:** Creating dark mode, active navigation states, and interactive buttons.

### Lesson 10 – Event Listeners

```javascript
const button = document.getElementById("btn");

button.addEventListener("click", () => {
  console.log("Button clicked!");
});
```

Common events:

- `click`
- `dblclick`
- `mouseover`
- `keydown`
- `input`
- `submit`

**Explanation:** `addEventListener()` runs a callback when the specified event occurs.

**Real-world use case:** Handling button clicks, form submissions, and user interactions.

### Lesson 11 – Creating and Removing Elements

```javascript
const newParagraph = document.createElement("p");

newParagraph.textContent = "Hello Krish";

const list = document.getElementById("list");

list.appendChild(newParagraph);

newParagraph.remove();

const anotherParagraph = document.createElement("p");

anotherParagraph.textContent = "First Paragraph";

list.prepend(anotherParagraph);
```

**Important methods:**

| Method | Purpose |
|---|---|
| `createElement()` | Creates a new element |
| `appendChild()` | Adds an element at the end |
| `prepend()` | Adds content at the beginning |
| `remove()` | Removes an element |

**Real-world use case:** Dynamically adding products, notifications, or list items to a webpage.

### Lesson 12 – Practical Project: To-Do List

**HTML:**

```html
<input id="taskInput" type="text">
<button id="addBtn">Add Task</button>
<ul id="taskList"></ul>
```

**JavaScript:**

```javascript
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");

  li.textContent = taskText;

  const deleteBtn = document.createElement("button");

  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
});
```

**How it works:**

1. Selects the input, button, and task list.
2. Listens for a button click.
3. Reads and trims the input value.
4. Prevents empty tasks.
5. Creates a new `li` element.
6. Creates a delete button.
7. Adds the delete button to the list item.
8. Adds the task to the list.
9. Clears the input.
10. Removes a task when its delete button is clicked.

**Real-world use case:** Task management applications, shopping lists, and dynamic list interfaces.

## Important DOM Methods

| Method / Property | Purpose |
|---|---|
| `getElementById()` | Selects an element by ID |
| `getElementsByClassName()` | Selects elements by class |
| `getElementsByTagName()` | Selects elements by tag |
| `querySelector()` | Selects the first CSS selector match |
| `querySelectorAll()` | Selects all CSS selector matches |
| `textContent` | Reads or changes text |
| `innerHTML` | Reads or changes HTML |
| `createElement()` | Creates an element |
| `appendChild()` | Adds an element |
| `remove()` | Removes an element |
| `addEventListener()` | Listens for events |

## Important Interview Concepts

### Difference Between HTMLCollection and NodeList

| HTMLCollection | NodeList |
|---|---|
| Returned by `getElementsByClassName()` | Returned by `querySelectorAll()` |
| Live collection | `querySelectorAll()` returns a static collection |
| Supports indexed access | Supports indexed access |
| Does not provide `forEach()` in the same way as NodeList | Supports `forEach()` |

### Difference Between querySelector() and querySelectorAll()

- `querySelector()` returns the first matching element.
- `querySelectorAll()` returns a static NodeList of all matching elements.

### Difference Between textContent and innerHTML

- `textContent` handles text.
- `innerHTML` handles HTML markup.
- Avoid inserting untrusted content into `innerHTML`.

### What is Event Delegation?

Event Delegation means attaching an event listener to a parent element to handle events from its child elements. It is especially useful for dynamically added elements.

## Technologies Used

- HTML
- JavaScript
- DOM API
- CSS manipulation
- Event Listeners

## Key Learning Outcomes

- Understood the DOM and DOM tree structure.
- Learned different ways to select HTML elements.
- Practiced changing text and HTML content.
- Learned how to modify CSS using JavaScript.
- Understood event listeners.
- Practiced creating, appending, and removing elements.
- Built a practical To-Do List application.

## Day 13 Interview Quiz

1. What is DOM?
   - A. Document Object Model
   - B. Data Object Model
   - C. Document Oriented Method
   - D. Data Oriented Model

2. What does `getElementById()` return when the ID does not exist?
   - A. undefined
   - B. false
   - C. null
   - D. Empty string

3. Which methods return HTMLCollection?
   - A. `getElementsByClassName()`
   - B. `getElementsByTagName()`
   - C. `querySelectorAll()`
   - D. `getElementById()`

4. `querySelector()` selects the first matching element. True or False?

5. What does `querySelectorAll()` return?
   - A. HTMLCollection
   - B. Single element
   - C. NodeList
   - D. Normal array

6. Which properties can change element content?
   - A. textContent
   - B. innerHTML
   - C. classList
   - D. style

7. Which method attaches an event listener?
   - A. addEvent()
   - B. addEventListener()
   - C. attachClick()
   - D. createEvent()

8. textContent interprets HTML tags as actual elements. True or False?

9. Which method creates a new HTML element?
   - A. appendChild()
   - B. remove()
   - C. createElement()
   - D. querySelector()

10. Which methods can add a class to an element?
    - A. classList.add()
    - B. classList.toggle()
    - C. classList.remove()
    - D. classList.contains()

## Quiz Answer Key

| Question | Answer |
|---|---|
| Q1 | A |
| Q2 | C |
| Q3 | A, B |
| Q4 | True |
| Q5 | C |
| Q6 | A, B |
| Q7 | B |
| Q8 | False |
| Q9 | C |
| Q10 | A, B |

**Quiz Score:** Not recorded in the submitted code.

## Day 13 Revision

- DOM and DOM tree
- Element selection methods
- HTMLCollection vs NodeList
- querySelector vs querySelectorAll
- textContent vs innerHTML
- CSS manipulation
- Event listeners
- Creating and removing elements
- Practical To-Do List project

## Progress

- Completed: Day 13
- Total: 30 Days
- Progress: 13/30

**Next Day:** JavaScript Events and Event Handling

#JavaScript #DOM #DOMManipulation #FrontendDevelopment #InterviewPreparation
