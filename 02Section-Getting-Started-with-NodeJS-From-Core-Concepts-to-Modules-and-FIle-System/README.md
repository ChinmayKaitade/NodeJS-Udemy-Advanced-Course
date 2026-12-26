# 🚀 Getting Started with Node.js — Core Concepts, Modules & File System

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
Hello World from script.js file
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
