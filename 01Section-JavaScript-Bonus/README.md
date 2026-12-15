# 🚀 NodeJS Udemy Advanced Course - Hitesh Choudhary & Piyush Garg

## 📌 Section 01: JavaScript - Bonus

### 🔗 Key Resources & Documentation

- ⚡ **[V8 JavaScript Engine](https://v8.dev/)** – Google’s open-source high-performance JavaScript and WebAssembly engine.
- 🟢 **[Node.js Official Website](https://nodejs.org/en)** – Cross-platform JavaScript runtime environment built on Chrome's V8 engine.
- 📚 **[Node.js API Documentation](https://nodejs.org/docs/latest/api/)** – Official reference for built-in Node.js modules, APIs, and runtime internals.

---

### ⚙️ Core Architecture: `V8 + Node.js`

Combining the **V8 Engine** (which compiles JavaScript directly to native machine code) with **Node.js** (which provides C++ bindings, `libuv`, and system-level APIs) unlocks JavaScript far beyond the browser environment.

---

### 🌐 What You Can Build with JavaScript

- ✨ **Interactive Web Pages** – Dynamic DOM manipulation, animations, and real-time user interactions.
- 💻 **Frontend Web Apps** – Single Page Applications (SPAs) and modern UIs using frameworks like React, Next.js, and Vue.
- 🛠️ **Backend Services** – Scalable REST APIs, GraphQL servers, microservices, and real-time WebSocket servers.
- 🖥️ **Desktop Apps** – Cross-platform native-like desktop software using Electron or Tauri.
- 📱 **Mobile Apps** – Cross-platform iOS and Android applications using React Native or Expo.

---

### 🧠 How JavaScript Executes Code Behind the Scenes

JavaScript is a **single-threaded, non-blocking, asynchronous, concurrent** runtime. Under the hood, execution relies on:

- 📦 **Call Stack** – Tracks function execution synchronously (LIFO - Last In, First Out).
- 🌐 **Web APIs / Node C++ APIs** – Handle asynchronous tasks (`setTimeout`, `fetch`, file I/O) outside the main thread.
- ⏳ **Callback / Task Queue & Microtask Queue** – Queues completed async callbacks (`Promises` get higher priority in the Microtask Queue).
- 🔄 **Event Loop** – Continuously monitors the Call Stack and pushes queued callbacks onto the stack once it is empty.

#### 🎥 Must-Watch Resource

- ▶️ **[What the heck is the event loop anyway? | Philip Roberts | JSConf EU](https://www.youtube.com/watch?v=8aGhZQkoFbQ)** – Visual breakdown of the Call Stack, Web APIs, Callback Queue, and Event Loop.

---

### 📦 Datatypes, Variables & Constants in JavaScript

#### 🖨️ Printing & Logging Output

```javascript
console.log("Hello"); // Prints with a trailing newline
process.stdout.write("Chai"); // Node.js stream write (no automatic newline)

console.table({ city: "Nagpur" }); // Displays structured data in a table
console.table({ city: "Pune" });
```

#### 🗂️ JavaScript Data Types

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

#### 🔄 Variable Reassignment (`let` vs `const`)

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
