
/*
========================================
DAY 7 - JAVASCRIPT FUNCTIONS
Frontend Developer Interview Preparation
========================================
*/


// Q1. Function Declaration
// Create a function that prints a welcome message.

function welcome() {
    console.log("Hello Krish, Welcome to JavaScript!");
}

welcome();


// Q2. Function Parameters and Arguments
// Create a function that adds two numbers.

function addNumbers(a, b) {
    console.log(a + b);
}

addNumbers(10, 20);


// Q3. Return Statement
// Create a function that multiplies two numbers
// and returns the result.

function multiplyNumbers(a, b) {
    return a * b;
}

const multiplyResult = multiplyNumbers(10, 20);
console.log(multiplyResult);


// Q4. Function Expression
// Create a function expression that subtracts two numbers.

const subtractNumbers = function(a, b) {
    return a - b;
};

const subtractResult = subtractNumbers(50, 20);
console.log(subtractResult);


// Q5. Arrow Function
// Create an arrow function that returns the square of a number.

const squareNumber = (num) => {
    let result = num * num;
    return result;
};

const squareResult = squareNumber(5);
console.log(squareResult);


// Q6. Callback Function
// Pass one function as an argument to another function.

const displayMessage = function() {
    console.log("Hello World");
};

const processUser = function(callback) {
    callback();
};

processUser(displayMessage);


// Q7. Find the Largest of Three Numbers Using a Function.

const findLargest = function(a, b, c) {

    if (a > b && a > c) {
        return a;
    } 
    else if (b > a && b > c) {
        return b;
    } 
    else {
        return c;
    }

};

const finalValue = findLargest(10, 25, 15);

console.log("Largest Number Is:", finalValue);


// Q7 - Additional Practice: Arrow Function Version

const findLargestArrow = (a, b, c) => {

    if (a > b && a > c) {
        return a;
    } 
    else if (b > a && b > c) {
        return b;
    } 
    else {
        return c;
    }

};

console.log(findLargestArrow(10, 25, 15));


/*
========================================
DAY 7 COMPLETED
Topics:
1. Function Declaration
2. Parameters and Arguments
3. Return Statement
4. Function Expression
5. Arrow Function
6. Callback Function
7. Practical Function Problem
========================================
*/


/*
========================================
DAY 7 - JAVASCRIPT FUNCTIONS QUIZ
========================================

Q1. What does a function declaration do?

Answer:
Defines a reusable block of code.


Q2. What is the output?

function add(a, b) {
    return a + b;
}
console.log(add(5, 7));

Answer: 12


Q3. In function multiply(a, b), what are a and b called?

Answer: Parameters


Q4. A JavaScript function without an explicit
return statement returns undefined.

Answer: True


Q5. Which is a valid function expression?

Answer:
const greet = function() { };


Q6. What is the output?

const square = (num) => num * num;
console.log(square(4));

Answer: 16


Q7. Which statements about return are correct?

Answers:
- It ends the current function execution.
- It sends a value back to the caller.
- Its returned value can be stored in a variable.


Q8. Calling processUser(displayMessage) passes
the function itself as an argument.

Answer: True


Q9. What is the output?

function test() {
    console.log("Hello");
}

const result = test();
console.log(result);

Answer:
Hello
undefined


Q10. Which function call correctly passes
10 and 20 to this function?

const addNumbers = (a, b) => a + b;

Answer:
addNumbers(10, 20)


========================================
REVISION QUIZ - ROUND 2
========================================

Q1. What is the output?

function welcome(name) {
    return "Hello " + name;
}
console.log(welcome("Krish"));

Answer: Hello Krish


Q2. What is the output?

const calculate = function(a, b) {
    return a - b;
};
console.log(calculate(30, 10));

Answer: 20


Q3. Which symbol is used in an arrow function?

Answer: =>


Q4. A function expression can be assigned
to a const variable.

Answer: True


Q5. What is the output?

function demo() {
    return 10;
    console.log(20);
}
demo();

Answer: 10


Q6. Which are valid ways to define functions?

Answers:
- Arrow function
- Function expression
- Function declaration


Q7. What is the output?

const double = (num) => {
    const result = num * 2;
    return result;
};
console.log(double(6));

Answer: 12


Q8. Calling a function with parentheses
immediately invokes it.

Answer: True


Q9. What is the output?

function add(a, b) {
    console.log(a + b);
}
const result = add(4, 5);
console.log(result);

Answer:
9
undefined


Q10. Which correctly passes a callback named
welcome to processUser?

Answer:
processUser(welcome)


========================================
DAY 7 QUIZ RESULTS
========================================

Round 1: 7/10
Round 2: 8/10

Total: 15/20

========================================
DAY 7 COMPLETED
========================================
*/
