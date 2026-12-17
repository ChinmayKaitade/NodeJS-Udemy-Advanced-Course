// checking if a number is greater than another number:

let num1 = 5;
let num2 = 8;

console.log("I'm Regular Upper Code");

if (num1 > num2) {
  console.log("num1 is grater than num2");
} else {
  console.log("Nope, num1 is not greater");
}

console.log("I'm Regular Bottom Code");

// checking if a string is equal to another string
let username = "chai";
let anotherUsername = "chai";

if (username == anotherUsername) {
  console.log("Pick Another Username");
} else {
  console.log("You can Pick this Username");
}

// checking if a variable is a number or not

// let score = 44;
let score = "44";

if (typeof score === "number") {
  console.log("Yes, this is a number");
} else {
  console.log("No, that is not a number");
}

// checking if a boolean value is true or false
let isTeaReady = false;

if (isTeaReady) {
  console.log("Tea is Ready");
} else {
  console.log("Tea is not Ready");
}

// checking if an array is empty or not
// let items = [];
let items = ["item1"];

console.log(items.length);

if (items.length == 0) {
  console.log("Array is empty");
} else {
  console.log("Array is not empty");
}
