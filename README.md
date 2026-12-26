# 🚀 NodeJS Udemy Advanced Course

Welcome to the repository for the **NodeJS Advanced Course** taught by **Hitesh Choudhary** & **Piyush Garg**! This repository contains structured notes, architectural diagrams, code snippets, and key takeaways from each section of the course.

---

## 📚 Table of Contents

- [Section 01: JavaScript - Bonus](#-section-01-javascript---bonus)
- [Section 02: Getting Started with Node.js](#-section-02-getting-started-with-nodejs)
- [Section 03: Understanding Events and Buffers](#-section-03-understanding-events-and-buffers)
- [Tech Stack & Tools](#-tech-stack--tools)
- [Contributing & Notes](#-contributing--notes)

---

## ⚡ Section 01: JavaScript - Bonus

Before diving deep into Node.js internals, this section lays down the foundational story and mechanics of JavaScript.

### 📌 Topics Covered

- 👋 **Course Introduction** – Overview of the curriculum, learning path, and backend engineering mindset.
- 📜 **JavaScript Story (Console to V8 Engine)** – How JS evolved from a browser scripting language to a backend runtime powered by Google's **V8 Engine**.
- 🧠 **JavaScript Execution Model** – Call Stack, Web/Node APIs, Task & Microtask Queues, and the Event Loop.
- 📦 **Core JS Fundamentals** – Data types, variables (`let` / `const`), operators, primitives vs non-primitives, conditionals, arrays, loops, functions, arrow functions, `this`, and execution context.

---

## 🟢 Section 02: Getting Started with Node.js

Core concepts, module systems, file handling, and the internal architecture of Node.js.

### 📌 Topics Covered

- ❓ **What is Node.js?** – Understanding Node.js as a JavaScript runtime environment built on Chrome's V8 engine and C++ system APIs (`libuv`), not a framework or library.
- 💻 **Environment Setup & First Script** – Installing LTS releases (even-numbered versions), verifying `node -v` / `npm -v`, and running `script.js`.
- ⚖️ **Node.js vs Browser JS** – Differences between Browser Web APIs (`alert`, `DOM`, `window`) and Node.js system APIs (`fs`, `http`, `path`, `os`).
- 📦 **Module System** – Built-in modules, third-party (`npm`) packages, custom local modules, the CommonJS wrapper function, and `require()` resolution.
- 🛠️ **npm & `package.json`** – Managing project metadata, scripts, dependencies, `package-lock.json`, and `@types/node`.
- 📂 **File System (`fs`) & Blocking vs Non-Blocking I/O** – Synchronous (`readFileSync`, `writeFileSync`) vs asynchronous (`readFile`) operations.
- 🧠 **Internal Architecture** – Event Queue, Event Loop, and the `libuv` Thread Pool (default size: `4`).

---

## 🔔 Section 03: Understanding Events and Buffers

Building reactive, event-driven Node.js applications.

### 📌 Topics Covered

- 🔄 **Event-Driven Architecture** – How Node.js uses actions (events) to trigger responses via the publisher–subscriber model.
- 🧩 **`EventEmitter` Class** – Creating, emitting, and listening to custom events using the built-in `events` module.
- 🚀 **Real-World Use Cases** – Managing async workflows cleanly, real-time apps (chat, notifications, streams), and how core modules (`fs`, `http`, `stream`) use events internally.

---

## 🛠️ Tech Stack & Tools

- 🟢 **Node.js**
- 🟨 **JavaScript (ES6+)**
- ⚙️ **V8 Engine & `libuv`**
- 📦 **npm**

---

## 🤝 Contributing & Notes

Explore each section's markdown notes and code examples for detailed breakdowns and hands-on practice. Happy Coding! 💻✨
