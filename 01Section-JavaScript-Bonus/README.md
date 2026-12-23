# 🚀 NodeJS Udemy Advanced Course — Hitesh Choudhary & Piyush Garg

> Comprehensive notes, concepts, and coding challenges from **Section 01: JavaScript - Bonus**.

---

## 📌 Section 01: JavaScript - Bonus

### 🔗 Key Resources & Documentation

- ⚡ **[V8 JavaScript Engine](https://v8.dev/)** – Google’s open-source high-performance JavaScript and WebAssembly engine.
- 🟢 **[Node.js Official Website](https://nodejs.org/en)** – Cross-platform JavaScript runtime environment built on Chrome's V8 engine.
- 📚 **[Node.js API Documentation](https://nodejs.org/docs/latest/api/)** – Official reference for built-in Node.js modules, APIs, and runtime internals.

---

## ⚙️ Core Architecture: `V8 + Node.js`

Combining the **V8 Engine** (which compiles JavaScript directly to native machine code) with **Node.js** (which provides C++ bindings, `libuv`, and system-level APIs) unlocks JavaScript far beyond the browser environment.

---

## 🌐 What You Can Build with JavaScript

- ✨ **Interactive Web Pages** – Dynamic DOM manipulation, animations, and real-time user interactions.
- 💻 **Frontend Web Apps** – Single Page Applications (SPAs) and modern UIs using frameworks like React, Next.js, and Vue.
- 🛠️ **Backend Services** – Scalable REST APIs, GraphQL servers, microservices, and real-time WebSocket servers.
- 🖥️ **Desktop Apps** – Cross-platform native-like desktop software using Electron or Tauri.
- 📱 **Mobile Apps** – Cross-platform iOS and Android applications using React Native or Expo.

---

## 🧠 How JavaScript Executes Code Behind the Scenes

JavaScript is a **single-threaded, non-blocking, asynchronous, concurrent** runtime. Under the hood, execution relies on:

- 📦 **Call Stack** – Tracks function execution synchronously (LIFO - Last In, First Out).
- 🌐 **Web APIs / Node C++ APIs** – Handle asynchronous tasks (`setTimeout`, `fetch`, file I/O) outside the main thread.
- ⏳ **Callback / Task Queue & Microtask Queue** – Queues completed async callbacks (`Promises` get higher priority in the Microtask Queue).
- 🔄 **Event Loop** – Continuously monitors the Call Stack and pushes queued callbacks onto the stack once it is empty.

### 🎥 Must-Watch Resource

- ▶️ **[What the heck is the event loop anyway? | Philip Roberts | JSConf EU](https://www.youtube.com/watch?v=8aGhZQkoFbQ)** – Visual breakdown of the Call Stack, Web APIs, Callback Queue, and Event Loop.

---

## 📦 Datatypes, Variables & Constants

### 🖨️ Printing & Logging Output

```javascript
console.log("Hello"); // Prints with a trailing newline
process.stdout.write("Chai"); // Node.js stream write (no automatic newline)

console.table({ city: "Nagpur" }); // Displays structured data in a table
console.table({ city: "Pune" });
```

### 🗂️ JavaScript Data Types

JavaScript has **8 data types** categorized into **Primitive** and **Non-Primitive (Reference)** types:

- 🔤 **String** – Text values (`"chaicode.com"`)
- 🔢 **Number** – Integers and floating-point numbers (`90`, `3.14`)
- ✅ **Boolean** – Logical `true` or `false`
- 🐘 **BigInt** – Arbitrarily large integers (`9007199254740991n`)
- ❓ **Undefined** – Variable declared but not yet assigned a value
- ∅ **Null** – Intentional absence of any object value
- 🔑 **Symbol** – Unique and immutable primitive identifier
- 🧩 **Object** – Key-value collections, arrays, and functions

```javascript
// Single-line comment
/* Multi-line comment */

// Primitive declarations
let marks = 90;
let name = "chaicode.com";
let isLoggedIn = false;

// Non-Primitive (Object & Array)
let teaTypes = ["lemon tea", "orange tea", "oolong tea"];
let user = { firstname: "chinmay", lastname: "kaitade" };

// Copying value by reference/variable
var score = 100; // Legacy function-scoped declaration (prefer let/const)
let getScore = score;
console.log("getScore:", getScore); // Output: getScore: 100
```

### 🔄 Variable Reassignment (`let` vs `const`)

- **`let`** – Block-scoped variable whose value **can** be reassigned.
- **`const`** – Block-scoped constant whose binding **cannot** be reassigned after initialization.

```javascript
// Reassigning with `let` (Valid)
let gameName = "spiderman";
gameName = "batman";
console.log("Game Name is:", gameName); // Output: Game Name is: batman

// Reassigning with `const` (Throws TypeError)
const username = "chinmaydotcom";
username = "chinmaydotin"; // ❌ TypeError: Assignment to constant variable.
console.log("Username is:", username);
```

---

## 🧮 Operations in JavaScript

### ➕ Arithmetic & Unary Operators

```javascript
let score = 100;
let bonus = 25;
let totalScore = score + bonus; // 125

let addition = 4 + 5; // 9
let subtract = 9 - 3; // 6
let multiplication = 3 * 4; // 12
let division = 8 / 2; // 4
let remainder = 9 % 2; // 1 (Modulus)
let exponent = 2 ** 3; // 8 (Exponentiation)

// Increment & Decrement
let myScore = 110;
myScore++; // 111

let credits = 56;
credits--; // 55
```

### ⚖️ Comparison Operators

```javascript
let num1 = 3;
let num2 = 3;
let num3 = 6;

console.log(num1 == num2); // true  (Equal to)
console.log(num1 != num3); // true  (Not equal to)
console.log(num1 > num3); // false (Greater than)
console.log(num1 < num3); // true  (Less than)
```

### 🔗 Logical Operators

- `&&` (**AND**) – Returns `true` only if **both** operands are true.
- `||` (**OR**) – Returns `true` if **at least one** operand is true.
- `!` (**NOT**) – Reverses/negates the boolean value.

```javascript
let isLoggedIn = true;
let isPaid = true;
console.log(isLoggedIn && isPaid); // true

let isEmailUser = true;
let isGoogleUser = false;
console.log(isEmailUser || isGoogleUser); // true
```

### 📝 Assignment Operators

```javascript
let score = 10 + 11; // 21

let num1 = 10;
// num1 = num1 + 5;
num1 += 5; // Shorthand addition assignment (15)

console.log(num1); // Output: 15
```

### 🎯 Operator Precedence

Parentheses `()` carry the highest precedence, ensuring inner expressions evaluate first before outer operations.

```javascript
let score = 2 * (3 + 2) - 1;
// Step 1: (3 + 2) = 5
// Step 2: (2 * 5) = 10
// Step 3: 10 - 1  = 9
console.log(score); // Output: 9
```

---

## 🧩 Primitives & Non-Primitives

### 🗂️ Type Categories

1. **Primitive Types** _(Immutable, stored by value)_

- `String`, `Boolean`, `Number`, `Null`, `Undefined`, `Symbol` _(plus `BigInt`)_

2. **Non-Primitive Types** _(Mutable, stored by reference)_

- `Object`, `Functions`, `Array`

### 🧪 Primitive Examples & Wrapper Objects

```javascript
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

// Template literals (modern & cleaner)
let greetMessage = `Hello ${username}`;
console.log(greetMessage); // Hello chinmay

let demoOne = `value is ${2 * 2}`;
console.log(demoOne); // value is 4

// Symbol (always unique)
let sm1 = Symbol();
let sm2 = Symbol();
console.log(sm1 == sm2); // false
```

### 🧱 Non-Primitives (`Object`, `Date`, `Array`) & Type Coercion

- **`const` with Objects** – The variable reference cannot be reassigned, but the object's **properties can be mutated** or added.
- **Type Coercion & Conversion** – Watch out for implicit conversion (like `"1" + 1` becoming `"11"`) and explicit conversion with `Number()`.

```javascript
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
```

---

## 🔀 Five Challenges on Conditions

### 1️⃣ Check if a Number is Greater than Another

```javascript
let num1 = 5;
let num2 = 8;

console.log("I'm Regular Upper Code");

if (num1 > num2) {
  console.log("num1 is greater than num2");
} else {
  console.log("Nope, num1 is not greater"); // ✅ Executed
}

console.log("I'm Regular Bottom Code");
```

### 2️⃣ Check if a String is Equal to Another String

```javascript
let username = "chai";
let anotherUsername = "chai";

if (username == anotherUsername) {
  console.log("Pick Another Username"); // ✅ Executed
} else {
  console.log("You can Pick this Username");
}
```

### 3️⃣ Check if a Variable is a Number or Not

```javascript
// let score = 44;
let score = "44";

if (typeof score === "number") {
  console.log("Yes, this is a number");
} else {
  console.log("No, that is not a number"); // ✅ Executed (type is "string")
}
```

### 4️⃣ Check if a Boolean Value is True or False

```javascript
let isTeaReady = false;

if (isTeaReady) {
  console.log("Tea is Ready");
} else {
  console.log("Tea is not Ready"); // ✅ Executed
}
```

### 5️⃣ Check if an Array is Empty or Not

```javascript
// let items = [];
let items = ["item1"];

console.log(items.length); // Output: 1

if (items.length == 0) {
  console.log("Array is empty");
} else {
  console.log("Array is not empty"); // ✅ Executed
}
```

---

## 🔟 Ten Challenges on Arrays & Methods

### 1️⃣ Access the First Element

> Declare an array `teaFlavors` containing `"green tea"`, `"black tea"`, and `"oolong tea"`. Access the first element and store it in `firstTea`.

```javascript
let teaFlavors = ["green tea", "black tea", "oolong tea"];
const firstTea = teaFlavors[0];
console.log(firstTea); // "green tea"
```

### 2️⃣ Access the Third Element

> Declare an array `cities` containing `"London"`, `"Tokyo"`, `"Paris"`, and `"New York"`. Access the third element and store it in `favoriteCity`.

```javascript
let cities = ["London", "Tokyo", "Paris", "New York"];
const favoriteCity = cities[2];
console.log(favoriteCity); // "Paris"
```

### 3️⃣ Modify an Element

> Change the second element of `teaTypes` (`["herbal tea", "white tea", "masala chai"]`) to `"jasmine tea"`.

```javascript
let teaTypes = ["herbal tea", "white tea", "masala chai"];
teaTypes[1] = "jasmine tea";
console.log(teaTypes); // ["herbal tea", "jasmine tea", "masala chai"]
```

### 4️⃣ Add Element to End (`push`)

> Declare `citiesVisited` with `["Mumbai", "Sydney"]` and add `"Berlin"` using `.push()`.

```javascript
let citiesVisited = ["Mumbai", "Sydney"];
citiesVisited.push("Berlin");
console.log(citiesVisited); // ["Mumbai", "Sydney", "Berlin"]
```

### 5️⃣ Remove Last Element (`pop`)

> Remove the last element from `teaOrders` using `.pop()` and store it in `lastOrder`.

```javascript
let teaOrders = ["chai", "iced tea", "matcha", "earl grey"];
const lastOrder = teaOrders.pop();
console.log(teaOrders); // ["chai", "iced tea", "matcha"]
console.log(lastOrder); // "earl grey"
```

### 6️⃣ Create a Soft Copy (Reference Copy)

> Both variables point to the **same memory reference**, so mutating one mutates the other.

```javascript
let popularTeas = ["green tea", "oolong tea", "chai"];
let softCopyTeas = popularTeas;

popularTeas.pop();
console.log(softCopyTeas); // ["green tea", "oolong tea"]
console.log(popularTeas); // ["green tea", "oolong tea"]
```

### 7️⃣ Create a Hard Copy (Spread Operator / `slice`)

> Creates a **new array in memory**, so mutating the original does not affect the copy.

```javascript
let topCities = ["Berlin", "Singapore", "New York"];
let hardCopyCities = [...topCities];
// Alternative: let hardCopyCities = topCities.slice();

topCities.pop();
console.log(hardCopyCities); // ["Berlin", "Singapore", "New York"]
console.log(topCities); // ["Berlin", "Singapore"]
```

### 8️⃣ Merge Two Arrays (`concat`)

> Merge `europeanCities` and `asianCities` into `worldCities`.

```javascript
let europeanCities = ["Paris", "Rome"];
let asianCities = ["Tokyo", "Bangkok"];
let worldCities = europeanCities.concat(asianCities);

console.log(worldCities); // ["Paris", "Rome", "Tokyo", "Bangkok"]
console.log(typeof worldCities); // "object"
```

### 9️⃣ Find Array Length (`length`)

> Find the length of `teaMenu` and store it in `menuLength`.

```javascript
let teaMenu = ["Masala Chai", "Oolong tea", "green tea", "earl tea"];
let menuLength = teaMenu.length;
console.log(menuLength); // 4
```

### 🔟 Check Element Existence (`includes`)

> Check if `"London"` exists in `cityBucketList` and store the boolean result in `isLondonInList`.

```javascript
let cityBucketList = ["Kyoto", "London", "Cape Town", "Vancouver"];
let isLondonInList = cityBucketList.includes("London");
console.log(isLondonInList); // true
```

---

## 🔁 Introduction to Loops

### 1️⃣ Sum of Numbers from 1 to 5 (`while` loop)

> Write a `while` loop that calculates the sum of all numbers from `1` to `5` and stores the result in `sum`.

```javascript
let sum = 0;
let i = 1;

while (i <= 5) {
  sum += i;
  i++;
}
console.log(sum); // 15
```

### 2️⃣ Countdown from 5 to 1 (`while` loop)

> Write a `while` loop that counts down from `5` to `1` and stores the numbers in an array named `countdown`.

```javascript
let countdown = [];
let j = 5;

while (j > 0) {
  countdown.push(j);
  j--;
}
console.log(countdown); // [5, 4, 3, 2, 1]
```

### 3️⃣ Collect Favorite Tea Types Until `"stop"` (`do-while` loop)

> Write a `do-while` loop that prompts a user to enter their favorite tea type until they enter `"stop"`. Store each tea type in `teaCollection`. _(Best run in a browser environment where `prompt()` is available.)_

```javascript
let teaCollection = [];
let tea;

do {
  tea = prompt("Enter your favorite tea type (or type 'stop' to finish):");

  if (tea !== "stop") {
    teaCollection.push(tea);
  }
} while (tea !== "stop");
```

### 4️⃣ Sum Numbers from 1 to 3 (`do-while` loop)

> Demonstrates a `do-while` loop executing the body at least once before evaluating the condition.

```javascript
let total = 0;
let k = 1;

do {
  total += k;
  k++;
} while (k <= 3);

console.log(total); // 6
```

### 5️⃣ Multiply Array Elements by 2 (`for` loop)

> Write a `for` loop that multiplies each element in `[2, 4, 6]` by `2` and stores the results in `multipliedNumbers`.

```javascript
let multipliedNumbers = [];
let numbers = [2, 4, 6];

for (let l = 0; l < numbers.length; l++) {
  multipliedNumbers.push(numbers[l] * 2);
}
console.log(multipliedNumbers); // [4, 8, 12]
```

### 6️⃣ Copy Cities into a New Array (`for` loop)

> Write a `for` loop that lists all the cities in `["Paris", "New York", "Tokyo", "London"]` and stores each city in `cityList`.

```javascript
let cities = ["Paris", "New York", "Tokyo", "London"];
let cityList = [];

for (let c = 0; c < cities.length; c++) {
  const myCity = cities[c];
  cityList.push(myCity);
}
console.log(cityList); // ["Paris", "New York", "Tokyo", "London"]
```

---

## 🔄 Ten Advanced Loop Challenges

### 1️⃣ Stop Loop When `"chai"` is Found (`for` + `break`)

> Write a `for` loop that loops through `["green tea", "black tea", "chai", "oolong tea"]` and stops when it finds `"chai"`. Store all teas before `"chai"` in `selectedTeas`.

```javascript
let teas = ["green tea", "black tea", "chai", "oolong tea"];
let selectedTeas = [];

for (let i = 0; i < teas.length; i++) {
  if (teas[i] === "chai") {
    break; // Stops before pushing "chai"
  }
  selectedTeas.push(teas[i]);
}
console.log(selectedTeas); // ["green tea", "black tea"]
```

### 2️⃣ Skip `"Paris"` (`for` + `continue`)

> Write a `for` loop that loops through `["London", "New York", "Paris", "Berlin"]` and skips `"Paris"`. Store the other cities in `visitedCities`.

```javascript
let cities = ["London", "New York", "Paris", "Berlin"];
let visitedCities = [];

for (let i = 0; i < cities.length; i++) {
  if (cities[i] === "Paris" || cities[i] === "paris") {
    continue;
  }
  visitedCities.push(cities[i]);
}
console.log(visitedCities); // ["London", "New York", "Berlin"]
```

### 3️⃣ Stop When Number `4` is Found (`for-of` + `break`)

> Use a `for-of` loop to iterate through `[1, 2, 3, 4, 5]` and stop when `4` is found. Store the numbers before `4` in `smallNumbers`.

```javascript
let numbers = [1, 2, 3, 4, 5];
let smallNumbers = [];

for (const num of numbers) {
  if (num === 4) {
    break;
  }
  smallNumbers.push(num);
}
console.log(smallNumbers); // [1, 2, 3]
```

### 4️⃣ Skip `"herbal tea"` (`for-of` + `continue`)

> Use a `for-of` loop to iterate through `["chai", "green tea", "herbal tea", "black tea"]` and skip `"herbal tea"`. Store the other teas in `preferredTeas`.

```javascript
let teaTypes = ["chai", "green tea", "herbal tea", "black tea"];
let preferredTeas = [];

for (const tea of teaTypes) {
  if (tea === "herbal tea") {
    continue;
  }
  preferredTeas.push(tea);
}
console.log(preferredTeas); // ["chai", "green tea", "black tea"]
```

### 5️⃣ Stop Object Loop at `"Berlin"` (`for-in` + `break`)

> Use a `for-in` loop to loop through `citiesPopulation`. Stop when `"Berlin"` is found and store all previous cities' populations in `cityNewPopulations`.

```javascript
let citiesPopulation = {
  London: 8900000,
  "New York": 8400000,
  Paris: 2200000,
  Berlin: 3500000,
};

let cityNewPopulations = {};

for (const city in citiesPopulation) {
  if (city == "Berlin") {
    break;
  }
  cityNewPopulations[city] = citiesPopulation[city];
}
console.log(cityNewPopulations);
// { London: 8900000, "New York": 8400000, Paris: 2200000 }
```

### 6️⃣ Skip Cities Below 3 Million (`for-in` + `continue`)

> Use a `for-in` loop to loop through `worldCities`. Skip any city with a population below `3000000` and store the rest in `largeCities`.

```javascript
let worldCities = {
  Sydney: 5000000,
  Tokyo: 9000000,
  Berlin: 3500000,
  Paris: 2200000,
};
let largeCities = {};

for (const city in worldCities) {
  if (worldCities[city] < 3000000) {
    continue;
  }
  largeCities[city] = worldCities[city];
}
console.log(largeCities);
// { Sydney: 5000000, Tokyo: 9000000, Berlin: 3500000 }
```

### 7️⃣ Stop Adding at `"chai"` (`forEach` + `return`)

> Write a `forEach` loop through `["earl grey", "green tea", "chai", "oolong tea"]`. Skip `"chai"` using `return` _(note: `forEach` does not support `break` directly, so `return` skips the current callback)_.

```javascript
let teaCollection = ["earl grey", "green tea", "chai", "oolong tea"];
let availableTeas = [];

teaCollection.forEach((tea) => {
  if (tea == "chai") {
    return;
  }
  availableTeas.push(tea);
});
console.log(availableTeas); // ["earl grey", "green tea", "oolong tea"]
```

### 8️⃣ Skip `"Sydney"` (`forEach` + `return`)

> Write a `forEach` loop through `["Berlin", "Tokyo", "Sydney", "Paris"]`. Skip `"Sydney"` and store the other cities in `traveledCities`.

```javascript
let myWorldCities = ["Berlin", "Tokyo", "Sydney", "Paris"];
let traveledCities = [];

myWorldCities.forEach((city) => {
  if (city === "Sydney") {
    return;
  }
  traveledCities.push(city);
});
console.log(traveledCities); // ["Berlin", "Tokyo", "Paris"]
```

### 9️⃣ Skip `7` & Double the Rest (`for` + `continue`)

> Write a `for` loop that iterates through `[2, 5, 7, 9]`. Skip `7` and multiply the rest by `2`. Store the results in `doubledNumbers`.

```javascript
let myNumbers = [2, 5, 7, 9];
let doubledNumbers = [];

for (let i = 0; i < myNumbers.length; i++) {
  if (myNumbers[i] === 7) {
    continue;
  }
  doubledNumbers.push(myNumbers[i] * 2);
}
console.log(doubledNumbers); // [4, 10, 18]
```

### 🔟 Stop When Tea Name Length > 10 (`for-of` + `break`)

> Use a `for-of` loop to iterate through `["chai", "green tea", "black tea", "jasmine tea", "herbal tea"]` and stop when the length of the current tea name is greater than `10`. Store the teas iterated over in `shortTeas`.

```javascript
let myTeas = ["chai", "green tea", "black tea", "jasmine tea", "herbal tea"];
let shortTeas = [];

for (const tea of myTeas) {
  if (tea.length > 10) {
    break;
  }
  shortTeas.push(tea);
}
console.log(shortTeas); // ["chai", "green tea", "black tea"]
```

---

## 🎯 Functions, Arrow Functions, `this` & Execution Context

### 📚 Recommended Reading

- 📖 **[How JavaScript Works Behind the Scenes — JavaScript Execution Context (freeCodeCamp)](https://www.freecodecamp.org/news/how-javascript-works-behind-the-scene-javascript-execution-context/)** – Deep dive into Global Execution Context, Function Execution Context, Memory Creation Phase, and Code Execution Phase.

### 1️⃣ Basic Function Declaration (`makeTea`)

> Write a function named `makeTea` that takes one parameter, `typeOfTea`, and returns a string like `"Making green tea"` when called with `"green tea"`. Store the result in a variable named `teaOrder`.

```javascript
function makeTea(typeOfTea) {
  return `Making ${typeOfTea}`;
}

let teaOrder = makeTea("lemon tea");
console.log(teaOrder); // "Making lemon tea"
```

### 2️⃣ Nested Functions & Execution Context (`orderTea`)

> Create a function named `orderTea` that takes one parameter, `teaType`. Inside this function, create another function named `confirmOrder` that returns a message like `"Order Confirmed for Chai"`. Call `confirmOrder` from within `orderTea` and return the result.

```javascript
function orderTea(teaType) {
  function confirmOrder() {
    return `Order Confirmed for Chai`;
  }
  return confirmOrder();
}

let orderConfirmation = orderTea("green tea");
console.log(orderConfirmation); // "Order Confirmed for Chai"
```

### 3️⃣ Arrow Function (`calculateTotal`)

> Write an arrow function named `calculateTotal` that takes two parameters: `price` and `quantity`. The function should return the total cost by multiplying `price` and `quantity`. Store the result in a variable named `totalCost`.

```javascript
const calculateTotal = (price, quantity) => {
  return price * quantity;
};

let totalCost = calculateTotal(499, 100);
console.log(totalCost); // 49900
```

### 4️⃣ Higher-Order Function (`processTeaOrder`)

> Write a function named `processTeaOrder` that takes another function, `makeTea`, as a parameter and calls it with the argument `"earl grey"`. Return the result of calling `makeTea`.

```javascript
function makeTea(typeOfTea) {
  return `make tea: ${typeOfTea}`;
}

function processTeaOrder(teaFunction) {
  return teaFunction("earl grey");
}

let order = processTeaOrder(makeTea);
console.log(order); // "make tea: earl grey"
```

### 5️⃣ Function Returning a Function / Closures (`createTeaMaker`)

> Write a function named `createTeaMaker` that returns another function. The returned function should take one parameter, `teaType`, and return a message like `"Making green tea"`. Store the returned function in a variable named `teaMaker` and call it with `"green tea"`.

```javascript
function createTeaMaker() {
  return function (teaType) {
    return `Making ${teaType}`;
  };
}

let teaMaker = createTeaMaker();
let result = teaMaker("oolong tea");
console.log(result); // "Making oolong tea"
```
