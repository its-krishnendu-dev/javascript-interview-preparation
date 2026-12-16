
// ============================================================
// DAY 14 - JAVASCRIPT INTERVIEW PREPARATION
// Topic: Events and Event Handling
// ============================================================


// ============================================================
// LESSON 1 - WHAT ARE JAVASCRIPT EVENTS?
// ============================================================

// Events are actions that happen in the browser.
// Examples: click, submit, keydown, mouseover.

// addEventListener() listens for an event.

const button1 = document.getElementById("myButton");

if (button1) {
    button1.addEventListener("click", function() {
        console.log("Button clicked!");
    });
}


// ============================================================
// LESSON 2 - TYPES OF JAVASCRIPT EVENTS
// ============================================================

// 1. Mouse Events
// click, dblclick, mouseover, mouseout

// 2. Keyboard Events
// keydown, keyup

// 3. Form Events
// submit, input, change, focus, blur

// 4. Window Events
// load, resize, scroll

// Example:

document.addEventListener("click", function() {
    console.log("Document clicked!");
});


// ============================================================
// LESSON 3 - addEventListener()
// ============================================================

// Syntax:
// element.addEventListener("event", callback);

// We can attach multiple listeners to one element.

const button2 = document.getElementById("btn");

if (button2) {

    function sayHello() {
        console.log("Hello!");
    }

    function sayWelcome() {
        console.log("Welcome!");
    }

    button2.addEventListener("click", sayHello);
    button2.addEventListener("click", sayWelcome);

    // Remove event listener using the same function reference.
    // button2.removeEventListener("click", sayHello);
}


// ============================================================
// LESSON 4 - EVENT OBJECT
// ============================================================

// The event object contains information about an event.

document.addEventListener("click", function(event) {

    console.log("Event type:", event.type);
    console.log("Target:", event.target);
    console.log("Current Target:", event.currentTarget);

});


// ============================================================
// LESSON 5 - event.target VS event.currentTarget
// ============================================================

// event.target:
// The original element where the event happened.

// event.currentTarget:
// The element whose event listener is currently executing.

const parent = document.getElementById("parent");

if (parent) {

    parent.addEventListener("click", function(event) {

        console.log("Target:", event.target);
        console.log("Current Target:", event.currentTarget);

    });

}


// ============================================================
// LESSON 6 - EVENT BUBBLING
// ============================================================

// Event bubbling means an event travels from the target
// element upward through its ancestors.

// Example: Child -> Parent -> Grandparent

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

// Clicking the child produces:
// Child clicked!
// Parent clicked!


// ============================================================
// LESSON 7 - EVENT CAPTURING
// ============================================================

// Event capturing means an event travels from ancestors
// toward the target element.

// Capturing order:
// Grandparent -> Parent -> Child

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

// true enables capturing.
// false or omitted uses bubbling by default.


// ============================================================
// LESSON 8 - stopPropagation()
// ============================================================

// stopPropagation() prevents the event from continuing
// along its propagation path.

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

// Clicking the child prints:
// Child clicked!

// Parent listener does not run for this event.


// ============================================================
// LESSON 9 - EVENT DELEGATION
// ============================================================

// Event Delegation means attaching one event listener
// to a parent to handle events from its child elements.

// It uses event bubbling.
// It can handle dynamically added child elements.

const todoList = document.getElementById("todoList");

if (todoList) {

    todoList.addEventListener("click", function(event) {

        // classList accesses the element's CSS classes.
        // contains() checks whether a class exists.

        if (event.target.classList.contains("delete")) {

            event.target.parentElement.remove();

            console.log("Todo deleted!");

        }

    });

}

// HTML example:
//
// <ul id="todoList">
//   <li>
//     Learn JavaScript
//     <button class="delete">Delete</button>
//   </li>
// </ul>


// ============================================================
// LESSON 10 - preventDefault()
// ============================================================

// preventDefault() prevents the browser's default action.

// Example: Preventing normal form submission.

const myForm = document.getElementById("myForm");

if (myForm) {

    myForm.addEventListener("submit", function(event) {

        event.preventDefault();

        console.log("Form submitted without page reload!");

    });

}

// Another example:
// event.preventDefault() can stop a link from navigating
// to its destination when clicked.


// ============================================================
// LESSON 11 - KEYBOARD EVENTS
// ============================================================

// keydown: When a key is pressed down.
// keyup: When a key is released.
// keypress: Deprecated. Avoid using it.

// event.key tells us which key was pressed.

document.addEventListener("keydown", function(event) {

    console.log("Key pressed:", event.key);

    if (event.key === "Enter") {
        console.log("Enter key pressed!");
    }

});


// ============================================================
// LESSON 12 - MOUSE EVENTS
// ============================================================

// click: Single click
// dblclick: Double click
// mousedown: Mouse button pressed
// mouseup: Mouse button released
// mouseover: Mouse moves onto an element
// mouseout: Mouse leaves an element
// mousemove: Mouse moves over an element

const productCard = document.querySelector(".product-card");

if (productCard) {

    productCard.addEventListener("mouseover", function() {
        productCard.style.backgroundColor = "lightblue";
    });

    productCard.addEventListener("mouseout", function() {
        productCard.style.backgroundColor = "white";
    });

}


// ============================================================
// LESSON 13 - FORM EVENTS
// ============================================================

// input: Runs when input value changes as user types.
// change: Runs when a value is committed.
// focus: Input receives focus.
// blur: Input loses focus.
// submit: Form is submitted.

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


// ============================================================
// LESSON 14 - PRACTICAL PROJECT
// Interactive Counter and Registration Form
// ============================================================

// PART 1 - INTERACTIVE COUNTER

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


// PART 2 - REGISTRATION FORM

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


// ============================================================
// DAY 14 - JAVASCRIPT INTERVIEW QUIZ
// Total Questions: 10
// ============================================================

// Q1. What is a JavaScript event?
// A. A CSS property
// B. An action that happens in the browser
// C. An HTML attribute
// D. A JavaScript variable

// Q2. Which method attaches an event listener?
// A. addEvent()
// B. addEventListener()
// C. attachClick()
// D. createEventListener()

// Q3. What does event.target represent?
// A. The original element where the event occurred
// B. The parent element
// C. The document object
// D. The window object

// Q4. Event bubbling travels from child to parent.
// A. True
// B. False

// Q5. Which method stops event propagation?
// A. preventDefault()
// B. removeEventListener()
// C. stopPropagation()
// D. stopEvent()

// Q6. Why do we use Event Delegation?
// A. It reduces the need for multiple listeners
// B. It uses event bubbling
// C. It automatically creates HTML elements
// D. It handles dynamically added child elements
// Select all correct answers.

// Q7. What does event.preventDefault() do?
// A. Stops event bubbling
// B. Prevents the browser's default action
// C. Removes an event listener
// D. Stops JavaScript execution

// Q8. Which event runs when a key is pressed down?
// A. keyup
// B. keydown
// C. click
// D. submit

// Q9. Which event occurs when a user double-clicks?
// A. click
// B. mouseover
// C. dblclick
// D. mouseup

// Q10. Which event runs as a user types into an input?
// A. blur
// B. focus
// C. submit
// D. input


// ============================================================
// DAY 14 - QUIZ ANSWERS WITH EXPLANATIONS
// ============================================================

// Q1. B
// Events are actions that happen in the browser.

// Q2. B
// addEventListener() attaches an event listener.

// Q3. A
// event.target is the original event target.

// Q4. A (True)
// Event bubbling travels from target toward ancestors.

// Q5. C
// stopPropagation() stops further event propagation.

// Q6. A, B, D
// Event Delegation uses bubbling, reduces listeners,
// and supports dynamically added child elements.

// Q7. B
// preventDefault() prevents the browser's default action.

// Q8. B
// keydown runs when a key is pressed down.

// Q9. C
// dblclick runs when an element is double-clicked.

// Q10. D
// input runs when the input value changes as the user types.


// ============================================================
// END OF DAY 14
// ============================================================
