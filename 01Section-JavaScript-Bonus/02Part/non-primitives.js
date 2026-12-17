// Objects (Properties can be modified even with const)
const username = { firstName: "chinmay", isLoggedIn: true };

username.firstName = "Mr. Chinmay";
username.lastName = "Kaitade";

console.log(username.firstName); // Mr. Chinmay
console.log(username.lastName); // Kaitade
console.log(typeof username); // object

// Date Object
let today = new Date();
console.log(today); // Current date and time
console.log(today.getDate()); // Day of the month (1-31)

// Array
let anotherUser = ["chinmay", true];
console.log(anotherUser[0]); // chinmay

// Implicit Type Coercion
console.log("1" + 1); // "11" (String concatenation)

// Explicit Type Conversion
let isValue = "2abc";
console.log(typeof Number(isValue)); // number (actual value is NaN)
console.log(Number(null)); // 0
console.log(Number(undefined)); // NaN
