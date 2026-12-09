// JavaScript Const

// Variables defined with const cannot be Redeclared
// Variables defined with const cannot be Reassigned
// Variables defined with const have block scope.

const PI = 3.141592653589793;
// PI = 3.14; // This will give an error
// PI = PI + 10; // This will also give an error

// Must be Assigned
// JavaScript const variables must be assigned a value when they are declared

// Correct
const pi = 3.141592653589793;

// Incorrect
// const PI;
// PI = 3.141592653589793;

// When to use JavaScript const?
// use const when you declare:
// - A new Array
// - A new Object
// - A new Function
// - A new RegExp

// Constant Arrays
// You can change the elements of a constant array:

// You can create a constant array:
const cars = ["Saab", "Volvo", "BMW"];

// You can change an element:
cars[0] = "Toyota";

// You can add an element:
cars.push("Audi");

// But you can NOT reassign the array:
const Cars = ["Saab", "volvo", "BMW"];
//Cars = ["Toyota", "Volvo", "Audi"]; // ERROR

// Constant Objects

// You can create a const object:
const car = { type: "Fiat", model: "500", color: "white" };
// You can change a property
car.color = "red";
// You can add a property
car.owner = "Johnson";

// But you can NOT reassign the object:
// car = { type: "Volvo", model: "EX60", color: "red" }; // ERROR

// Block Scope
// Declaring a variable with const is similar to let when it come to Block Scope

const x = 10;
// Here x is 10

{
  const x = 2;
  // Here x is 2
}
// Here x is 10

// Redeclaring an existing var or let variable to const, in the same scope, is not allowed:
var a = 2; // Allowed
// const a = 2; // Not allowed

{
  let a = 2; // Allowed
  //   const a = 2; // Not allowed
}

{
  const a = 2; // Allowed
  //   const a = 2; // Not allowed
}

// Reassigning an existing const variable, in the same scope, is not allowed:
const z = 2; // Allowed
// z = 2; // Not allowed
// var z = 2; // Not allowed
// let z = 2; // Not allowed
// const z = 2; // Not allowed

{
  const z = 2; // Allowed
  //   z = 2; // Not allowed
  //   var z = 2; // Not allowed
  //   let z = 2; // Not allowed
  //   const z = 2; // Not allowed
}

// Redeclaring a variable with const, in another scope, or in another block, is allowed:
const y = 2; // Allowed

{
  const y = 3; // Allowed
}

{
  const y = 4; // Allowed
}

// Variables defined with const are hoisted to the top, but not initialised
carName; // Reference Error
// const carName;
