// if statement
// Use the JavaScript if statement to execute a block of code when a condition is true.

let age = 18;
let text = "You can Not drive";

if (age >= 18) {
  text = "You can drive";
}

// Nested if

let ageTwo = 16;
let country = "USA";
let textTwo = "You can Not drive";

if (country == "USA") {
  if (ageTwo >= 16) {
    text = "You can drive!";
  }
}

// A better solution than NESTED if
if (country == "USA" && ageTwo >= 16) {
  text = "You can drive!";
}

// // else Statement
// if (conditionOne) {
//   // block of code to be executed if conditionalOne is true
// } else if (conditionTwo) {
//   // block of code to be executed if the conditionOne is false and conditionTwo is true
// } else {
//   // block of code to be executed if the conditionOne is false and conditionTwo is false.
// }

time = 9;

if (time < 10) {
  greeting = "Good morning";
} else if (time < 20) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}
// Ternary Operator - takes three operands
// (condition) ? expressionOne : expressionTwo
// shorthand for if...else

let isMember = true;
let discount = isMember ? 0.2 : 0;

// switch control flow
// switch executes the code block that match an expression
// switch uses strict camparison (===)
switch (new Date().getDay()) {
  case 0:
    day = "Sunday";
    break; // breaks out of the switch block. Stops the execution inside the switch block. No more statements in the switch block will be executed.
  case 1:
    day = "Monday";
    break;
  case 2:
    day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case 6:
    day = "Saturday";
    break;
}

// default keyword - can act as a fallback.
switch (new Date().getDay()) {
  case 6:
    text = "Today is Saturday";
    break;
  case 0:
    text = "Today is Sunday";
    break;
  default:
    text = "Looking forward to the Weekend";
}

// Common code block
// Different switch cases to use the same code
switch (new Date().getDay()) {
  case 4:
  case 5:
    text = "Soon it is the Weekend";
    break;
  case 0:
  case 6:
    text = "It is the Weekend";
    break;
  default:
    text = "Looking forward to the Weekend";
}

// Strict comparison
// switch uses strict comparison (===)
let x = "0";
switch (x) {
  case 0:
    text = "Off";
    break;
  case 1:
    text = "On";
    break;
  default:
    text = "No value found";
}

// Booleans
// Booleans are primitive data type that can only have one of two values: true or false.
const hour = new Date().getHours();
let Greeting;

if (hour < 18) {
  Greeting = "Good day!";
} else {
  Greeting = "Good evening!";
}
// Booleans are used in Loops
i = 0;
text = 0;
while (i < 10) {
  text += i;
  i++;
}

// Boolean function Boolean()
//Find out the if an expression (or variable) is true.
Boolean(10 > 9);
//or
// (10 > 9);

//Everything with a "value" is True
// 100 is true
// 3.14 is true
// -15 is true
// true is true
// "Hello" is true
// "false" is true
// (7 + 1 + 3.14) is true
// [ ] is true
// { } is true

// Everything without a "value" is False
// 0 is false
// "" is false
// undefined is false
// null is false
// NaN is false
// false is false

// JavaScript Booleans as Objects
let X = false;
// define boolean object using new keyword
let Y = new Boolean(false);
// WARNING: do not create Boolean objects: slows down execution and does not safely compare

// JavaScript Logical Operators

// Logical AND
// The && operator returns true if both expressions are true, other false
let a = 6;
let b = 3;
let c = a < 10 && b > 1; // true

// Logical OR
// The || operator returns true if one or both expressions are true, otherwise false.
let s = 6;
let t = -3;
let u = s > 0 || t > 0; //true

// Logical NOT
// The NOT operator (!) returns true for false expressions and false for true expressions
let j = 5 == 8;
let k = !(5 == 8);

// The Nullish Coalescing Operator (??)
// The ?? operator returns the right operand when the left operand is nullish (null or undefined), otherwise it returns the left operand.
let name = null;
let newText = "missing";
let result = name ?? newText;
