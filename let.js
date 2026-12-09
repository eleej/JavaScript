// JavaScript let
// Variables declared inside a {} block cannot be accessed from outside the block

{
  let x = 2;
}
// x can NOT be used here

// Function Scope
// Inside a function all varibles declared with var, let or const have Function Scope

function myFunction() {
  var _x = 1;
  let y = 2;
  const z = 3;
}
// x can NOT be used here
// y can NOT be used here
// z can NOT be used here

// Global Scope
// Variables declared with var always have Global Scope

{
  var X = 2;
}
// x CAN be used here

// Cannot be Redeclared
// Variables defined with let can not be redeclared.
// With let you can not do this:
let _X = "John Doe";
//let _X = 0;
// With var you can do this
var _X_ = "John Doe";
var _X_ = 0;

// Redeclaring Variables using var
// Can impose problems
var a = 10;
// Here a is 10

{
  var a = 2;
  // Here a is 2
}
// Here a is 2

// Redeclare using let to solve the problem
let b = 10;
// Here b is 10
{
  let b = 2;
  // Here b is 2
}
// Here b is 10

// Feature	        var	                        let	                        const
// Scope	        Function or global scope	Block-scope { }	            Block-scope { }
// Reassignment	    Can be updated  	        Can be updated	            Cannot be updated
// Redeclaration	Can be redeclared	        Cannot be redeclared	    Cannot be redeclared
// Hoisting	        Initialized as undefined	Hoisted, not initialized	Hoisted, not initialized

// with let, redeclaring a variable in the same block is NOT allowed
var i = 2; // Allowed
// let i = 3; // Not allowed

{
  let i = 2; // Allowed
  // let i = 3; // Not allowed
}

{
  let i = 2; // Allowed
  // var i = 3; // Not allowed
}

// Redeclaring a variable with let, in another block, IS allowed:
let j = 2; // Allowed

{
  let j = 3; // Allowed
}

{
  let j = 5; // Allowed
}
