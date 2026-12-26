# 🚀 Section-02: Getting Started with Node.js — Core Concepts, Modules & File System

> Structured notes on **Node.js**, its architecture, and why it is used for server-side development.

---

## 📌 What is Node.js & Why Use It for Server-Side Development?

### Node.js — Framework, Library, or Runtime?

- ❌ **Not a Framework** – It does not enforce a rigid application structure (like Express, NestJS, or Next.js do).
- ❌ **Not a Library** – It is not just a collection of helper functions you import into an existing app.
- ✅ **JavaScript Runtime Environment** – Node.js is an open-source, cross-platform environment that executes JavaScript code **outside the browser**.

### 📜 What is JavaScript & The JS Engine Limitation?

Originally, JavaScript was built strictly for the web browser and came with a major limitation: **it could only execute inside a browser window**. Every major browser uses its own JavaScript engine to run JS code:

| Browser             | JavaScript Engine                    |
| :------------------ | :----------------------------------- |
| **Google Chrome**   | ⚡ **V8** _(Open Source)_            |
| **Mozilla Firefox** | 🕷️ **SpiderMonkey**                  |
| **Safari**          | 🧭 **Apple WebKit (JavaScriptCore)** |

### ⚙️ How Node.js Was Created

In **2009**, **Ryan Dahl** took Chrome's open-source **V8 Engine** and embedded it inside a **C++ program**, adding system-level APIs (file system, networking, OS access). That combination became the **Node.js Runtime Environment**:

```text
⚡ V8 Engine (Open Source)  +  🛠️ C++ Program (System APIs / libuv)  =  🟢 Node.js Runtime
```

---

## 🌐 What You Can Do with Node.js

> Official Website: 🟢 **[Node.js](https://nodejs.org/en)**

- 💻 **Run JS Outside the Browser** – Execute scripts directly on your OS terminal or server.
- 🖥️ **Build Web Servers** – Create scalable REST APIs, GraphQL servers, and real-time backends with JS.
- ⌨️ **Build CLI Tools** – Develop powerful command-line utilities and developer tooling.
- 📱 **Build iOS & Android Apps** – Power backend services and tooling for cross-platform mobile ecosystems (e.g., React Native, Expo).
- ⌚ **Build IoT & Watch Apps** – Run lightweight JavaScript services on smart devices, wearables, and embedded hardware.

---

## 💻 Installing Node.js & Setting Up a Local Development Environment

### 📥 Which Version Should You Download?

> Download the **LTS (Long-Term Support)** version from 🟢 **[nodejs.org](https://nodejs.org/en)**.

- 🟢 **Even-numbered versions** (e.g., `v20`, `v22`, `v24`) are **LTS** — stable, widely supported, and typically recommended for production and local development.
- 🧪 **Odd-numbered versions** (e.g., `v21`, `v23`) are **Current** — intended for testing the latest experimental features and generally not used for production.

### ✅ Verify Installation in Terminal

After installing, open your terminal (or VS Code integrated terminal) and run:

```bash
node -v   # Check installed Node.js version
npm -v    # Check installed npm (Node Package Manager) version
```

---

## 📝 Your First Node.js Script: Writing & Running Hello World

Create a file named `script.js` and add the following code:

```javascript
console.log("Hello from script.js file");

const a = 1;
const b = 2;

const sum = a + b;
console.log("sum is", sum);
```

### ▶️ Run the Script in Terminal

Execute the file using the `node` command:

```bash
node script.js
```

**Output:**

```text
Hello from script.js file
sum is 3
```

---

## ⚖️ Node.js vs Browser JavaScript Engines: Key Differences

There are **two different environments** to run JavaScript, and each provides its own set of extra APIs on top of the core JS engine:

```text
🌐 Browser Environment  =  JavaScript Engine  +  Browser / Web APIs (DOM, alert, window, setTimeout)
🟢 Node.js Environment  =  JavaScript Engine  +  Node.js System APIs (fs, http, path, os, setTimeout)
```

### 📊 Side-by-Side Comparison

| Feature / API                        | 🌐 Browser JavaScript             | 🟢 Node.js                                           |
| ------------------------------------ | --------------------------------- | ---------------------------------------------------- |
| **Core JS Language**                 | ✅ Supported                      | ✅ Supported                                         |
| **`alert()` / `prompt()`**           | ✅ Browser API (works in browser) | ❌ `ReferenceError: alert is not defined`            |
| **DOM (`document`, `window`)**       | ✅ Available                      | ❌ Not available                                     |
| **File System (`fs`)**               | ❌ Restricted for security        | ✅ Full OS file read/write access                    |
| **`setTimeout()` / `setInterval()`** | ✅ Provided by **Web APIs**       | ✅ Provided by **Node.js C++ APIs (`libuv` timers)** |
| **`fetch()`**                        | ✅ Built-in Web API               | ✅ Built-in _(Node.js v18+)_                         |

### 🧪 Example: Why `alert()` Fails in Node.js

```javascript
alert("This is an alert message");
// 🌐 Browser: Opens a popup dialog box
// 🟢 Node.js: ❌ ReferenceError: alert is not defined
```

---

## 📦 Understanding Node.js Modules & Their Role in Structuring Code

Modules help break large applications into reusable, maintainable pieces of code.

### 🗂️ Types of Modules in Node.js

1. **Built-in (Core) Modules** – Shipped directly with Node.js (no installation needed), e.g., `fs`, `path`, `http`, `os`.
2. **Third-Party (External) Modules** – Community packages installed via `npm install`, e.g., `jsonwebtoken`, `express`.
3. **Custom (Local) Modules** – Your own JavaScript files imported using a relative path, e.g., `./math.js`.

### 🔄 The Node.js Module Wrapper Function & `require()`

Behind the scenes, Node.js wraps every CommonJS file inside a **wrapper function** that provides `exports`, `require`, `module`, `__filename`, and `__dirname`:

```javascript
(function (exports, require, module, __filename, __dirname) {
  // Your module code actually lives here
});
```

When you call `require("<module_name>")`, Node.js generally resolves it in this order:

1. Checks if it is a **built-in module** (e.g., `require("fs")`).
2. Checks `node_modules` for a **third-party installed package** (e.g., `require("jsonwebtoken")`).
3. Resolves relative/local **custom modules** when a path prefix like `./` or `../` is given (e.g., `require("./math.js")`).
4. **Throws an error** (`MODULE_NOT_FOUND`) if it cannot be found.

```javascript
require("fs"); // 1. Built-in module
require("jsonwebtoken"); // 2. 3rd-party module (via npm install)
require("./math.js"); // 3. Custom local module
```

---

## 🛠️ Working with Third-Party Modules using `npm` and `package.json`

### 📦 What is `npm`?

**`npm` (Node Package Manager)** is the default package manager for Node.js, used to install, manage, and share third-party packages and libraries.

```bash
npm init -y               # Initialize a new project and generate package.json
npm install @types/node   # Install TypeScript type definitions for Node.js
```

### 📄 `package.json` — Project Configuration File

Located in the **root directory** of your project, `package.json` acts as the manifest/config file containing key metadata:

- **`name`** – Name of your project/package.
- **`version`** – Current semantic version of your project (e.g., `1.0.0`).
- **`scripts`** – Custom terminal shortcuts (e.g., `start`, `dev`, `test`).
- **`dependencies`** – List of third-party packages required to run the project.

### 🔒 `package-lock.json`

Automatically generated when packages are installed. It locks the **exact versions** and dependency tree of every installed package so that everyone working on the project gets identical installations.

### 🧩 Useful Package Example: `@types/node`

- Installing `@types/node` provides **TypeScript definitions and VS Code IntelliSense (auto-complete)** for built-in Node.js modules like `fs`, `path`, and `http`.

---

## 📂 Using the File System (`fs`) Module to Read and Write Files

The built-in `fs` module lets you interact directly with the operating system's file system (reading, writing, appending, creating/removing directories, and deleting files).

```javascript
const fs = require("fs"); // Built-in module

// console.log(fs); // Prints all available methods on the fs module

// Read file contents synchronously
const content = fs.readFileSync("notes.txt", "utf-8");

// Write (create or overwrite) a file synchronously
fs.writeFileSync("copy.txt", "Random things in developer mind!!", "utf-8");

console.log(content);
```

### 🧰 Common Synchronous `fs` Methods

| Method                    | Purpose                                          |
| ------------------------- | ------------------------------------------------ |
| **`fs.readFileSync()`**   | Reads the entire contents of a file              |
| **`fs.writeFileSync()`**  | Creates a new file or overwrites an existing one |
| **`fs.appendFileSync()`** | Appends data to the end of a file                |
| **`fs.mkdirSync()`**      | Creates a new directory/folder                   |
| **`fs.rmdirSync()`**      | Removes an empty directory                       |
| **`fs.unlinkSync()`**     | Deletes a file                                   |

---

## ⏳ Understanding Blocking vs Non-Blocking Code Execution in Node.js

Node.js handles file operations and I/O in two main ways:

- 🛑 **Sync => Blocking Operations** – Code executes line by line. Node.js waits for the operation (like reading a file) to finish before moving to the next line.
- ⚡ **Async => Non-Blocking Operations** – Node.js offloads the operation and continues executing the rest of the script immediately. Once the task finishes, the callback function runs with `(error, data)`.

### 📊 Side-by-Side Comparison

| Feature             | 🛑 Synchronous (Blocking)          | ⚡ Asynchronous (Non-Blocking)        |
| ------------------- | ---------------------------------- | ------------------------------------- |
| **Execution Flow**  | Pauses the main thread until done  | Runs in the background; doesn't block |
| **Method Example**  | `fs.readFileSync()`                | `fs.readFile()`                       |
| **Result Handling** | Returns the data directly          | Uses a callback `(error, data)`       |
| **Best Use Case**   | Startup configs, small CLI scripts | Web servers, concurrent requests      |

### 🧪 Code Example: `readFileSync` vs `readFile`

```javascript
const fs = require("fs");

// Task: Read the contents of notes.txt

console.log("Starting Script");

// 1. Sync => Blocking Operation
const content = fs.readFileSync("notes.txt", "utf-8");
console.log("Content", content);

console.log("Ending Script");

// 2. Async => Non-Blocking Operation
fs.readFile("notes.txt", "utf-8", function (error, data) {
  if (error) {
    console.log(error);
  } else {
    console.log("Content Fetched", data);
  }
});
```

### 🖥️ Execution Order Output

```text
Starting Script
Content <contents of notes.txt>         <-- Blocks until finished
Ending Script                           <-- Runs only after Sync read completes
Content Fetched <contents of notes.txt> <-- Async callback runs once I/O finishes
```

---

## 🧠 The Internal Architecture of Node.js: Event Loop & Thread Pool

Node.js is often called **single-threaded**, which is true for the **JavaScript main thread**—but behind the scenes, it uses **libuv** (a C library) to handle asynchronous I/O concurrently via the **Event Loop** and a **Thread Pool**.

### 🔄 Request Execution Flow

```text
📥 Incoming Request
        │
        ▼
  📋 Event Queue (FIFO)
        │
        ▼
  🔁 Event Loop (Main Thread)
        │
   ┌────┴─────────────────────────┐
   │                              │
   ▼                              ▼
🛑 Blocking (Sync)          ⚡ Non-Blocking (Async)
Runs on Main Thread         Offloaded to libuv Thread Pool / OS
(blocks other requests)     (default: 4 threads, configurable)
                                  │
                                  ▼
                            ✅ Callback pushed back to Event Queue
                            when work completes
```

### 🔑 Core Components

- **V8 Engine** – Executes JavaScript code synchronously on the single main thread (Call Stack).
- **Event Queue** – Holds incoming requests and callbacks waiting to be picked up.
- **Event Loop** – Continuously monitors the Call Stack and Event Queue, executing ready callbacks and delegating heavy async work.
- **libuv Thread Pool** – A pool of worker threads (**default size: `4`**, customizable via `UV_THREADPOOL_SIZE`) that handles blocking C++ operations like `fs` file I/O, `crypto`, `zlib`, and DNS lookups without stalling the main thread.

> 💡 **Best Practice:** Generally prefer **non-blocking (async)** methods for I/O in web servers so a single slow operation doesn't block all other users.
