// Number
let balance = 90;
let anotherBalance = new Number(120); // Object wrapper

console.log(typeof balance); // number
console.log(typeof anotherBalance); // object
console.log(anotherBalance.valueOf()); // 120

// Boolean
let isActive = true;
let isReallyActive = new Boolean(true); // ❌ Not recommended (wrapper object)

// Null & Undefined
let firstName;
let lastName = null;
console.log(firstName); // undefined
console.log(lastName); // null

// String & Template Literals
let myString = "hello";
let myStringOne = "hola";
let username = "chinmay";

// String concatenation (older way)
// let oldGreet = myString + "Chinmay";
// console.log(oldGreet);

// Template literals (modern & cleaner)
let greetMessage = `Hello ${username}`;
console.log(greetMessage); // Hello chinmay

let demoOne = `value is ${2 * 2}`;
console.log(demoOne); // value is 4

// Symbol (always unique)
let sm1 = Symbol();
let sm2 = Symbol();
console.log(sm1 == sm2); // false
