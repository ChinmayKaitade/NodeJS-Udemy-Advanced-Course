# 🚀 Getting Started with Node.js — Core Concepts, Modules & File System

> Structured notes on **Node.js**, its architecture, and why it is used for server-side development.

---

## 📌 What is Node.js & Why Use It for Server-Side Development?

### ❓ Node.js — Framework, Library, or Runtime?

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
