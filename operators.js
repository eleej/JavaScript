// JavaScript Assignment (=)
let x = 10;

// JavaScript Addition (+)
let a = 5;
let b = 2;
let c = a + b;

// JavaScript Multiplication (*)
let X = 5;
let Y = 2;
let Z = X + Y;

// JavaScript Arithmetic Operators
let A = 3;
let B = (100 + 50) * A;

// Arithmetic Operators

// Operator	Description
// +	Addition
// -	Subtraction
// *	Multiplication
// **	Exponentiation
// /	Division
// %	Modulus (Division Remainder)
// ++	Increment
// --	Decrement

// JavaScript String Addition (concatenate)
let text1 = "John";
let text2 = "Doe";
let text3 = text1 + " " + text2;

// += Assignmeng operator
let textOne = "What a very ";
textOne += "nice day";

let s = 10;
s += 5;

// Operator	Example	    Same As
// =	    x = y	    x = y
// +=	    x += y	    x = x + y
// -=	    x -= y	    x = x - y
// *=	    x *= y	    x = x * y
// /=	    x /= y	    x = x / y
// %=	    x %= y	    x = x % y
// **=	    x **= y	x    = x ** y

// Comparison Operators

// Operator	    Description	                        Example
// ==	        equal to	                        x == 5
// ===	        equal value and equal type	        x === 5
// !=	        not equal	                        x != 5
// !==	        not equal value or not equal type	x !== 5
// >	        greater than	                    x > 5
// <	        less than	                        x < 5
// >=	        greater than or equal to	        x >= 5
// <=	        less than or equal to	            x <= 5

// JavaScrip Logical Operators
// Operator	    Description
// &&	        logical and
// ||	        logical or
// !	        logical not

// Operators and Operands
// The numbers (in an arithmetic operation) are called operands.
// The operation (to be performed between the two operands) is defined by an operator.

// Operand	Operator	Operand
// 100	    +	        50

// Division
// In arithmetic, the division of two integers produces a quotient and a remainder.
// The result of a modulo operation is the remainder of an arithmetic division.

// Increment Operator
let i = 5;
i++; // increment i by one
let j = i;

// Decrement Operator
let o = 5;
o++; // decrement o by one
let p = o;

// The Logical AND assignment operator (&&=)
// If the first value if truthy, the second value is assigned
let S = true;
let T = (S &&= 10);

// The Logical OR assignment operator (||=)
// If the first value is false, the second value is assigned.
let U = false;
let V = (U ||= 10);

// The Nullish coalescing assigment operator (??=)
// if the first value is undefined or null, assign the second value
let P = undefined;
let Q = (P ??= 10);
// or
let N = null;
let M = (N ??= 10);

// Conditionals

// if, else if and else statements
if (conditionOne) {
  // code to execute if conditionalOne is true
} else if (conditionTwo) {
  // code to execute if the conditionOne is false and conditionTwo is true
} else {
  // code to execute if the conditionOne is false and conditionTwo is false
}

// switch Statements
// Use switch to specify many alternative code block to execute.
switch (expression) {
  case x:
    // code block
    break;
  case y:
    // code block
    break;
  default:
  // code block
}

// Ternary operator (? :)
// Use (? :) (ternary) as a shorthand for if...else.
condition ? expressionOne : expressionTwo;
