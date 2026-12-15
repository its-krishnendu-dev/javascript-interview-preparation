
// ============================================================
// DAY 13 - JAVASCRIPT INTERVIEW PREPARATION
// Topic: DOM Manipulation
// ============================================================


// ============================================================
// LESSON 1 - WHAT IS DOM?
// ============================================================

// DOM = Document Object Model

// DOM represents an HTML document as a tree of objects.
// JavaScript uses the DOM to access and modify HTML elements.

// Example HTML:
//
// <h1 id="heading">Hello Krish</h1>

// JavaScript:
const heading1 = document.getElementById("heading");

console.log(heading1);


// ============================================================
// LESSON 2 - DOM TREE STRUCTURE
// ============================================================

// Example HTML:
//
// <body>
//   <div>
//     <h1>Hello</h1>
//     <p>Welcome</p>
//   </div>
// </body>

// DOM relationships:
//
// body = Parent
// div = Child of body
// h1 and p = Children of div
// h1 and p = Siblings


// ============================================================
// LESSON 3 - getElementById()
// ============================================================

// Selects one element using its ID.

const heading2 = document.getElementById("heading");

console.log(heading2);

// If the ID does not exist, it returns null.

const missingElement = document.getElementById("wrongId");

console.log(missingElement); // null


// ============================================================
// LESSON 4 - getElementsByClassName()
// ============================================================

// Selects all elements with a particular class.
// Returns an HTMLCollection.

const titles = document.getElementsByClassName("title");

console.log(titles);

console.log(titles[0]);
console.log(titles[1]);


// ============================================================
// LESSON 5 - getElementsByTagName()
// ============================================================

// Selects all elements with a particular tag name.
// Returns an HTMLCollection.

const paragraphs = document.getElementsByTagName("p");

console.log(paragraphs);

console.log(paragraphs[0]);


// ============================================================
// LESSON 6 - querySelector()
// ============================================================

// Selects the FIRST matching element using a CSS selector.

// Select by ID:
const firstHeading = document.querySelector("#heading");

// Select by class:
const firstTitle = document.querySelector(".title");

// Select by tag:
const firstParagraph = document.querySelector("p");

console.log(firstHeading);
console.log(firstTitle);
console.log(firstParagraph);


// ============================================================
// LESSON 7 - querySelectorAll()
// ============================================================

// Selects ALL matching elements.
// Returns a NodeList.

const allTitles = document.querySelectorAll(".title");

console.log(allTitles);

// Loop through NodeList using forEach().

allTitles.forEach((element) => {
  console.log(element.textContent);
});


// ============================================================
// LESSON 8 - textContent vs innerHTML
// ============================================================

// textContent changes or reads plain text.

const textHeading = document.getElementById("heading");

textHeading.textContent = "Welcome to JavaScript";

console.log(textHeading.textContent);


// innerHTML changes or reads HTML markup.

const container = document.getElementById("container");

container.innerHTML = "<p>Learning DOM Manipulation</p>";

// IMPORTANT:
// Never insert untrusted user input directly into innerHTML.
// It can create XSS security vulnerabilities.


// ============================================================
// LESSON 9 - CHANGING CSS USING JAVASCRIPT
// ============================================================

// JavaScript can modify CSS using the style property.

const cssHeading = document.getElementById("heading");

cssHeading.style.color = "red";
cssHeading.style.backgroundColor = "yellow";
cssHeading.style.fontSize = "30px";

// classList methods:

cssHeading.classList.add("active");

cssHeading.classList.remove("active");

cssHeading.classList.toggle("active");

console.log(cssHeading.classList.contains("active"));


// ============================================================
// LESSON 10 - EVENT LISTENERS
// ============================================================

// addEventListener() handles user interactions.

const button = document.getElementById("btn");

button.addEventListener("click", () => {
  console.log("Button clicked!");
});

// Common events:
//
// click
// dblclick
// mouseover
// keydown
// input
// submit


// ============================================================
// LESSON 11 - CREATING AND REMOVING ELEMENTS
// ============================================================

// createElement() creates a new HTML element.

const newParagraph = document.createElement("p");

newParagraph.textContent = "Hello Krish";


// appendChild() adds the element to the DOM.

const list = document.getElementById("list");

list.appendChild(newParagraph);


// remove() removes an element.

newParagraph.remove();


// prepend() adds an element at the beginning.

const anotherParagraph = document.createElement("p");

anotherParagraph.textContent = "First Paragraph";

list.prepend(anotherParagraph);


// ============================================================
// LESSON 12 - PRACTICAL PROJECT: TO-DO LIST
// ============================================================

// HTML:
//
// <input id="taskInput" type="text">
// <button id="addBtn">Add Task</button>
// <ul id="taskList"></ul>

// JavaScript:

const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");


addBtn.addEventListener("click", () => {

  const taskText = taskInput.value.trim();

  // Prevent empty tasks.

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  // Create list item.

  const li = document.createElement("li");

  li.textContent = taskText;

  // Create delete button.

  const deleteBtn = document.createElement("button");

  deleteBtn.textContent = "Delete";

  // Delete task.

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  // Add delete button inside list item.

  li.appendChild(deleteBtn);

  // Add list item to task list.

  taskList.appendChild(li);

  // Clear input.

  taskInput.value = "";

});


// ============================================================
// INTERVIEW QUIZ - DAY 13
// ============================================================

// Q1. What is DOM?
// A. Document Object Model
// B. Data Object Model
// C. Document Oriented Method
// D. Data Oriented Model

// Q2. What does getElementById() return
// when the ID does not exist?
// A. undefined
// B. false
// C. null
// D. Empty string

// Q3. Which methods return HTMLCollection?
// A. getElementsByClassName()
// B. getElementsByTagName()
// C. querySelectorAll()
// D. getElementById()

// Q4. querySelector() selects the first matching element.
// True or False?

// Q5. What does querySelectorAll() return?
// A. HTMLCollection
// B. Single element
// C. NodeList
// D. Normal array

// Q6. Which properties can change element content?
// A. textContent
// B. innerHTML
// C. classList
// D. style

// Q7. Which method attaches an event listener?
// A. addEvent()
// B. addEventListener()
// C. attachClick()
// D. createEvent()

// Q8. textContent interprets HTML tags as actual elements.
// True or False?

// Q9. Which method creates a new HTML element?
// A. appendChild()
// B. remove()
// C. createElement()
// D. querySelector()

// Q10. Which methods can add a class to an element?
// A. classList.add()
// B. classList.toggle()
// C. classList.remove()
// D. classList.contains()


// ============================================================
// ANSWER KEY WITH EXPLANATIONS
// ============================================================

// Q1. A
// DOM = Document Object Model.

// Q2. C
// getElementById() returns null if no element is found.

// Q3. A, B
// Both methods return HTMLCollection.

// Q4. True
// querySelector() returns the first matching element.

// Q5. C
// querySelectorAll() returns a NodeList.

// Q6. A, B
// textContent changes text and innerHTML changes HTML markup.

// Q7. B
// addEventListener() attaches an event listener.

// Q8. False
// textContent treats HTML tags as plain text.

// Q9. C
// createElement() creates a new HTML element.

// Q10. A, B
// add() adds a class. toggle() adds it if missing.

// ============================================================
// END OF DAY 13
// ============================================================
