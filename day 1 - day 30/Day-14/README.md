
# Day 14 – JavaScript Events and Event Handling

## Overview

Today I learned about JavaScript events and how to handle user interactions in the browser.

I practiced event listeners, event objects, event bubbling, event capturing, event delegation, `stopPropagation()`, and `preventDefault()`.

I also learned keyboard, mouse, and form events and built two practical projects: an interactive counter and a registration form.

## Topics Covered

1. JavaScript Events
2. Types of Events
3. `addEventListener()`
4. Event Object
5. `event.target` vs `event.currentTarget`
6. Event Bubbling
7. Event Capturing
8. `stopPropagation()`
9. Event Delegation
10. `preventDefault()`
11. Keyboard Events
12. Mouse Events
13. Form Events
14. Practical Counter and Registration Form

## Lessons and Coding Practice

### Lesson 1 – What Are JavaScript Events?

Events are actions that happen in the browser, such as clicking a button, typing into an input, or submitting a form.

```javascript
const button = document.getElementById("myButton");

if (button) {
  button.addEventListener("click", function() {
    console.log("Button clicked!");
  });
}
```

**Explanation:** `addEventListener()` listens for a specific event and executes a callback when it happens.

**Real-world use case:** Handling login buttons, navigation clicks, and form submissions.

### Lesson 2 – Types of JavaScript Events

**Mouse events:**
- `click`
- `dblclick`
- `mouseover`
- `mouseout`

**Keyboard events:**
- `keydown`
- `keyup`

**Form events:**
- `submit`
- `input`
- `change`
- `focus`
- `blur`

**Window events:**
- `load`
- `resize`
- `scroll`

Example:

```javascript
document.addEventListener("click", function() {
  console.log("Document clicked!");
});
```

**Real-world use case:** Responding to different types of user interactions in a frontend application.

### Lesson 3 – addEventListener()

**Syntax:**

```javascript
element.addEventListener("event", callback);
```

Multiple event listeners can be attached to one element.

```javascript
const button = document.getElementById("btn");

if (button) {
  function sayHello() {
    console.log("Hello!");
  }

  function sayWelcome() {
    console.log("Welcome!");
  }

  button.addEventListener("click", sayHello);
  button.addEventListener("click", sayWelcome);

  // Remove a listener using the same function reference.
  // button.removeEventListener("click", sayHello);
}
```

**Output when clicked:**
```text
Hello!
Welcome!
```

**Explanation:** Multiple listeners can respond to the same event. To remove a listener, use the same function reference that was registered.

### Lesson 4 – Event Object

The event object contains information about an event.

```javascript
document.addEventListener("click", function(event) {
  console.log("Event type:", event.type);
  console.log("Target:", event.target);
  console.log("Current Target:", event.currentTarget);
});
```

**Explanation:** The event object provides information about what happened and which element was involved.

**Real-world use case:** Identifying which button or element a user clicked.

### Lesson 5 – event.target vs event.currentTarget

**event.target:**
The original element where the event occurred.

**event.currentTarget:**
The element whose event listener is currently executing.

```javascript
const parent = document.getElementById("parent");

if (parent) {
  parent.addEventListener("click", function(event) {
    console.log("Target:", event.target);
    console.log("Current Target:", event.currentTarget);
  });
}
```

**Real-world use case:** Detecting which child element was clicked when a parent handles the event.

### Lesson 6 – Event Bubbling

Event bubbling means an event travels from the target element upward through its ancestors.

**Order:**

```text
Child → Parent → Grandparent
```

```javascript
const parentBox = document.getElementById("parentBox");
const childBox = document.getElementById("childBox");

if (parentBox && childBox) {
  parentBox.addEventListener("click", function() {
    console.log("Parent clicked!");
  });

  childBox.addEventListener("click", function() {
    console.log("Child clicked!");
  });
}
```

**When the child is clicked, output:**
```text
Child clicked!
Parent clicked!
```

**Real-world use case:** Handling events from nested elements and implementing event delegation.

### Lesson 7 – Event Capturing

Event capturing means an event travels from ancestors toward the target element.

**Order:**

```text
Grandparent → Parent → Child
```

```javascript
const grandparent = document.getElementById("grandparent");
const parentElement = document.getElementById("parentElement");
const childElement = document.getElementById("childElement");

if (grandparent && parentElement && childElement) {
  grandparent.addEventListener("click", function() {
    console.log("Grandparent capturing");
  }, true);

  parentElement.addEventListener("click", function() {
    console.log("Parent capturing");
  }, true);

  childElement.addEventListener("click", function() {
    console.log("Child capturing");
  }, true);
}
```

**Explanation:**
- `true` enables capturing.
- `false` or an omitted third argument uses bubbling by default.

**Real-world use case:** Handling events at an ancestor level before they reach a target element.

### Lesson 8 – stopPropagation()

`stopPropagation()` prevents an event from continuing along its propagation path.

```javascript
const parentContainer = document.getElementById("parentContainer");
const childButton = document.getElementById("childButton");

if (parentContainer && childButton) {
  parentContainer.addEventListener("click", function() {
    console.log("Parent clicked!");
  });

  childButton.addEventListener("click", function(event) {
    event.stopPropagation();

    console.log("Child clicked!");
  });
}
```

**Output when the child is clicked:**
```text
Child clicked!
```

**Explanation:** The event does not continue bubbling to the parent listener.

**Real-world use case:** Preventing a click inside a dropdown or modal from triggering an outer click handler.

### Lesson 9 – Event Delegation

Event Delegation means attaching one event listener to a parent element to handle events from its child elements.

It uses event bubbling and can handle dynamically added child elements.

```javascript
const todoList = document.getElementById("todoList");

if (todoList) {
  todoList.addEventListener("click", function(event) {
    if (event.target.classList.contains("delete")) {
      event.target.parentElement.remove();

      console.log("Todo deleted!");
    }
  });
}
```

Example HTML:

```html
<ul id="todoList">
  <li>
    Learn JavaScript
    <button class="delete">Delete</button>
  </li>
</ul>
```

**Explanation:**
1. Attach one listener to the parent.
2. Detect the clicked child using `event.target`.
3. Check whether it has the `delete` class.
4. Remove the corresponding task.

**Real-world use case:** Managing dynamically generated lists, tables, and product cards without attaching a separate listener to every child.

### Lesson 10 – preventDefault()

`preventDefault()` prevents the browser's default action.

Example: Preventing normal form submission.

```javascript
const myForm = document.getElementById("myForm");

if (myForm) {
  myForm.addEventListener("submit", function(event) {
    event.preventDefault();

    console.log("Form submitted without page reload!");
  });
}
```

It can also prevent a link from navigating to its destination.

**Important difference:**

| Method | Purpose |
|---|---|
| `preventDefault()` | Prevents the browser's default action |
| `stopPropagation()` | Stops further event propagation |

**Real-world use case:** Handling form validation and submitting data using JavaScript without a traditional page reload.

### Lesson 11 – Keyboard Events

```javascript
document.addEventListener("keydown", function(event) {
  console.log("Key pressed:", event.key);

  if (event.key === "Enter") {
    console.log("Enter key pressed!");
  }
});
```

**Important keyboard events:**

- `keydown`: A key is pressed down.
- `keyup`: A key is released.
- `keypress`: Deprecated; avoid using it.

**Real-world use case:** Handling Enter-key submission, keyboard shortcuts, and accessible navigation.

### Lesson 12 – Mouse Events

```javascript
const productCard = document.querySelector(".product-card");

if (productCard) {
  productCard.addEventListener("mouseover", function() {
    productCard.style.backgroundColor = "lightblue";
  });

  productCard.addEventListener("mouseout", function() {
    productCard.style.backgroundColor = "white";
  });
}
```

**Common mouse events:**

| Event | Purpose |
|---|---|
| `click` | Single click |
| `dblclick` | Double click |
| `mousedown` | Mouse button pressed |
| `mouseup` | Mouse button released |
| `mouseover` | Pointer enters an element or its descendant |
| `mouseout` | Pointer leaves an element or its descendant |
| `mousemove` | Pointer moves over an element |

**Real-world use case:** Product card hover effects and interactive menus.

### Lesson 13 – Form Events

```javascript
const usernameInput = document.getElementById("username");

if (usernameInput) {
  usernameInput.addEventListener("input", function(event) {
    console.log("Current value:", event.target.value);
  });

  usernameInput.addEventListener("focus", function() {
    console.log("Input focused!");
  });

  usernameInput.addEventListener("blur", function() {
    console.log("Input lost focus!");
  });
}
```

**Common form events:**

| Event | Purpose |
|---|---|
| `input` | Runs as the input value changes |
| `change` | Runs when a value is committed |
| `focus` | Input receives focus |
| `blur` | Input loses focus |
| `submit` | Form is submitted |

**Real-world use case:** Live form validation, registration forms, and displaying input feedback.

### Lesson 14 – Practical Project: Interactive Counter

```javascript
let count = 0;

const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

if (countDisplay && increaseBtn && decreaseBtn && resetBtn) {
  increaseBtn.addEventListener("click", function() {
    count++;
    countDisplay.textContent = count;
  });

  decreaseBtn.addEventListener("click", function() {
    count--;
    countDisplay.textContent = count;
  });

  resetBtn.addEventListener("click", function() {
    count = 0;
    countDisplay.textContent = count;
  });
}
```

**Required HTML:**

```html
<h2 id="count">0</h2>
<button id="increase">Increase</button>
<button id="decrease">Decrease</button>
<button id="reset">Reset</button>
```

**How it works:**
1. Starts the counter at zero.
2. Increase button increments the count.
3. Decrease button decrements the count.
4. Reset button sets the count back to zero.
5. Updates the displayed value using `textContent`.

**Real-world use case:** Quantity selectors, shopping cart item counts, and dashboard counters.

### Practical Project: Registration Form

```javascript
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const message = document.getElementById("message");

    if (username.trim() === "") {
      message.textContent = "Please enter your name!";
    } else {
      message.textContent = "Welcome, " + username + "!";
    }
  });
}
```

**Required HTML:**

```html
<form id="registerForm">
  <input id="username" type="text" placeholder="Enter your name">
  <button type="submit">Register</button>
</form>

<p id="message"></p>
```

**How it works:**
1. Listens for form submission.
2. Prevents the browser's default form submission.
3. Reads the username.
4. Checks whether the username is empty.
5. Displays a validation message or welcome message.

**Real-world use case:** Registration forms, login forms, and client-side form validation.

## Important Event Methods and Properties

| Method / Property | Purpose |
|---|---|
| `addEventListener()` | Attaches an event listener |
| `removeEventListener()` | Removes an event listener |
| `event.target` | Original event target |
| `event.currentTarget` | Element whose listener is executing |
| `stopPropagation()` | Stops event propagation |
| `preventDefault()` | Prevents default browser behavior |
| `event.key` | Identifies the pressed key |
| `event.type` | Identifies the event type |
| `event.classList` | Accesses classes on the target element |

## Important Interview Concepts

### Difference Between Event Bubbling and Capturing

| Event Bubbling | Event Capturing |
|---|---|
| Target to ancestors | Ancestors to target |
| Default propagation phase for listeners | Enabled using the third argument `true` |
| Child to parent | Parent to child |

### Difference Between event.target and event.currentTarget

- `event.target` identifies the original element where the event occurred.
- `event.currentTarget` identifies the element whose listener is currently running.

### Difference Between stopPropagation() and preventDefault()

- `stopPropagation()` stops the event from continuing through its propagation path.
- `preventDefault()` prevents the browser's default action.
- They solve different problems and can be used together when needed.

### What is Event Delegation?

Event Delegation attaches a listener to a parent element and handles events from its children using event bubbling.

### Why use Event Delegation?

- Reduces the number of event listeners.
- Handles dynamically added child elements.
- Makes event handling easier to maintain.

### Can we attach multiple listeners to one element?

Yes. Multiple listeners can be registered for the same event type.

## Technologies Used

- HTML
- JavaScript
- DOM API
- Event Listeners
- Event Object
- Event Bubbling and Capturing

## Key Learning Outcomes

- Understood JavaScript events.
- Learned different event types.
- Practiced using `addEventListener()`.
- Understood the event object.
- Learned `event.target` and `event.currentTarget`.
- Understood event bubbling and capturing.
- Practiced `stopPropagation()` and `preventDefault()`.
- Learned event delegation.
- Practiced keyboard, mouse, and form events.
- Built an interactive counter and registration form.

## Day 14 Interview Quiz

1. What is a JavaScript event?
   - A. A CSS property
   - B. An action that happens in the browser
   - C. An HTML attribute
   - D. A JavaScript variable

2. Which method attaches an event listener?
   - A. addEvent()
   - B. addEventListener()
   - C. attachClick()
   - D. createEventListener()

3. What does event.target represent?
   - A. The original element where the event occurred
   - B. The parent element
   - C. The document object
   - D. The window object

4. Event bubbling travels from child to parent.
   - A. True
   - B. False

5. Which method stops event propagation?
   - A. preventDefault()
   - B. removeEventListener()
   - C. stopPropagation()
   - D. stopEvent()

6. Why do we use Event Delegation? (Multi-select)
   - A. It reduces the need for multiple listeners
   - B. It uses event bubbling
   - C. It automatically creates HTML elements
   - D. It handles dynamically added child elements

7. What does event.preventDefault() do?
   - A. Stops event bubbling
   - B. Prevents the browser's default action
   - C. Removes an event listener
   - D. Stops JavaScript execution

8. Which event runs when a key is pressed down?
   - A. keyup
   - B. keydown
   - C. click
   - D. submit

9. Which event occurs when a user double-clicks?
   - A. click
   - B. mouseover
   - C. dblclick
   - D. mouseup

10. Which event runs as a user types into an input?
    - A. blur
    - B. focus
    - C. submit
    - D. input

## Quiz Answer Key

| Question | Answer |
|---|---|
| Q1 | B |
| Q2 | B |
| Q3 | A |
| Q4 | A (True) |
| Q5 | C |
| Q6 | A, B, D |
| Q7 | B |
| Q8 | B |
| Q9 | C |
| Q10 | D |

**Quiz Score:** Not recorded in the submitted code.

## Day 14 Revision

- JavaScript Events
- Event Listeners
- Event Object
- target vs currentTarget
- Event Bubbling
- Event Capturing
- stopPropagation()
- Event Delegation
- preventDefault()
- Keyboard Events
- Mouse Events
- Form Events
- Interactive Counter
- Registration Form

## Progress

- Completed: Day 14
- Total: 30 Days
- Progress: 14/30

**Next Day:** Continue JavaScript Interview Preparation.

#JavaScript #Events #EventHandling #EventDelegation #DOM #FrontendDevelopment #InterviewPreparation
