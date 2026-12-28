# ⚡ Section 03: Understanding Events and Buffers in Node.js — Building Reactive Apps

> Structured notes on **Node.js Events**, the `EventEmitter` class, and **Buffers** for handling raw binary data in reactive backend applications.

---

## 📌 What Are Events in Node.js & Why Are They Important?

### ❓ What Are Events in Node.js?

- 🔄 **Event-Driven Architecture** – Node.js follows an event-driven architecture where specific actions (**events**) trigger corresponding responses.
- 🧩 **`EventEmitter` Class** – Provided by the built-in `events` module to create, emit, and handle custom events in Node.js.
- 📡 **Publisher–Subscriber (Pub/Sub) Model** – Events work like a pub/sub pattern where an event is **emitted** (published) and registered **event listeners** (handlers/subscribers) respond to it.

```text
📢 Emitter (.emit("event"))  ──►  🔔 Event Triggered  ──►  👂 Listener(s) (.on("event", handler))
```

### 🚀 Why Use Events?

- 🧹 **Cleaner Asynchronous Programming** – Helps manage async workflows without falling into deeply nested callback hell.
- ⚡ **Built for Real-Time Applications** – Heavily used in chat apps, live notifications, webhooks, and data streams.
- 🛠️ **Core to Node.js Internals** – Built-in modules such as `fs`, `http`, and `stream` rely on events internally (e.g., incoming HTTP requests, file stream chunks, stream completion).

---

## 🛠️ Creating and Using `EventEmitter` in Node.js

### 1️⃣ Basic Events, Multiple Listeners, `once`, and Removing Listeners

You can attach **multiple listeners** to the same event, run a listener **only once** using `.once()`, inspect active listeners, and detach them with `.removeListener()`.

```javascript
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

// Multiple listeners on the same event
eventEmitter.on("greet", (username) => {
  console.log(`Hello, ${username} Welcome to Events in NodeJS!`);
});

eventEmitter.on("greet", (username) => {
  console.log(`Hey, ${username} Welcome to Events in NodeJS!`);
});

// One-time listener (runs only on the first emit)
eventEmitter.once("pushnotify", () => {
  console.log("This event will run only once");
});

// Emit the events
eventEmitter.emit("greet", "Chinmay");
eventEmitter.emit("pushnotify");
// eventEmitter.emit("pushnotify"); // Ignored because of .once()
eventEmitter.emit("greet", "Hitesh");

// Adding and removing a named listener
const myListener = () => {
  console.log("I am a dummy Listener for code");
};

eventEmitter.on("test", myListener);
eventEmitter.emit("test"); // Runs
eventEmitter.emit("test"); // Runs
eventEmitter.removeListener("test", myListener);
eventEmitter.emit("test"); // Does not run (listener removed)

// Inspecting listeners
console.log(eventEmitter.listeners("greet")); // Array of listener functions
console.log(eventEmitter.listenerCount("greet")); // 2

eventEmitter.emit("greet", "Siddhesh");
```

#### 🧰 Key `EventEmitter` Methods

| Method                                  | Purpose                                                                       |
| --------------------------------------- | ----------------------------------------------------------------------------- |
| **`emitter.on(event, fn)`**             | Registers a listener that runs every time the event is emitted                |
| **`emitter.once(event, fn)`**           | Registers a one-time listener that is automatically removed after firing once |
| **`emitter.emit(event, ...args)`**      | Triggers the event and passes arguments to all registered listeners           |
| **`emitter.removeListener(event, fn)`** | Detaches a specific named listener from an event                              |
| **`emitter.listeners(event)`**          | Returns an array of all listener functions attached to the event              |
| **`emitter.listenerCount(event)`**      | Returns the number of listeners registered for the event                      |

---

### 2️⃣ Extending `EventEmitter` with Classes (`Chat` Example)

In real-world Node.js apps, custom classes often **extend `EventEmitter`** so objects can emit domain-specific events directly using `this.emit()`.

```javascript
const EventEmitter = require("events");

class Chat extends EventEmitter {
  sendMessage(msg) {
    console.log(`Message Sent: ${msg}`);
    this.emit("messageReceived", msg);
  }
}

const chat = new Chat();

chat.on("messageReceived", (msg) => {
  console.log(`New Message: ${msg}`);
});

// Trigger event
chat.sendMessage("Hello Chinmay");
```

**Output:**

```text
Message Sent: Hello Chinmay
New Message: Hello Chinmay
```

---

### 3️⃣ Handling Error Events (`"error"`)

In Node.js, `"error"` is a **special event**. If an `"error"` event is emitted without a registered listener, Node.js throws an uncaught exception and crashes the process. Always register an `.on("error", ...)` listener to handle errors gracefully.

```javascript
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("error", (err) => {
  console.log(`Error Occurred: ${err.message}`);
});

eventEmitter.emit("error", new Error("Something Went Wrong!"));
```

**Output:**

```text
Error Occurred: Something Went Wrong!
```

---

## 💬 Building a Real-Time Chat App with Custom Events in Node.js

A modular chat room implementation using **`EventEmitter`** and a JavaScript **`Set`** to track active users and emit lifecycle events (`join`, `message`, `leave`).

### 1️⃣ `chatRoom.js` (Custom Module)

```javascript
const EventEmitter = require("events");

class ChatRoom extends EventEmitter {
  constructor() {
    super();
    this.users = new Set(); // Stores unique active users
  }

  join(user) {
    this.users.add(user);
    this.emit("join", user);
  }

  sendMessage(user, message) {
    if (this.users.has(user)) {
      this.emit("message", user, message);
    } else {
      console.log(`${user} is not in chat!`);
    }
  }

  leave(user) {
    if (this.users.has(user)) {
      this.users.delete(user);
      this.emit("leave", user);
    } else {
      console.log(`${user} is not in chat!`);
    }
  }
}

module.exports = ChatRoom;
```

### 2️⃣ `index.js` (Event Listeners & Simulation)

```javascript
const ChatRoom = require("./chatRoom.js");

const chat = new ChatRoom();

// Register event listeners
chat.on("join", (user) => {
  console.log(`${user} has joined a chat`);
});

chat.on("message", (user, message) => {
  console.log(`${user} : ${message}`);
});

chat.on("leave", (user) => {
  console.log(`${user} has left the chat`);
});

// Simulating the chat
chat.join("Alice");
chat.join("Bob");

chat.sendMessage("Alice", "Hey Bob, Hello to Everyone!");
chat.sendMessage("Bob", "Hey Alice, Hello to Everyone!");

chat.leave("Alice");
chat.sendMessage("Alice", "This message won't be sent!");
chat.leave("Bob");
// chat.sendMessage("Bob", "This message won't be sent!");
```

### 🖥️ Console Output

```text
Alice has joined a chat
Bob has joined a chat
Alice : Hey Bob, Hello to Everyone!
Bob : Hey Alice, Hello to Everyone!
Alice has left the chat
Alice is not in chat!
Bob has left the chat
```

---

## 🧱 Introduction to Buffers in Node.js: What & Why

### 🔗 Useful Resources & Tools

- 🔢 **[Binary / 64-Bit Converter (Penjee)](https://calc.penjee.com/)** – Visual tool for converting between binary, decimal, and floating-point representations.
- 🔤 **[Unicode Character Reference (Compart — `U+3164`)](https://www.compart.com/en/unicode/U+3164)** – Inspect Unicode code points, character encodings, and invisible characters.

### ❓ What Are Buffers in Node.js?

- 💾 **Temporary Storage for Binary Data** – A `Buffer` is a fixed-size chunk of raw memory allocated to hold binary data.
- ⚙️ **Bridging JS and Low-Level Binary Data** – JavaScript does not natively support direct low-level binary memory manipulation like C/C++, so Buffers allow Node.js to handle raw bytes efficiently.
- 📦 **Built for I/O Pipelines** – Most commonly used when dealing with file streams, network sockets, and binary protocols.

### 🚀 Why Do We Need Buffers?

- 🧵 **String Encoding Overhead** – JavaScript strings are **UTF-16 encoded**, making direct raw binary data handling inefficient and error-prone.
- 🧠 **Stored Outside V8's Heap** – Buffers allocate raw binary memory **outside the V8 garbage-collected heap**, enabling faster I/O and handling of large payloads without bloating the JS heap.
- 🛠️ **Essential Across Core Node.js APIs**:
- 📂 **File System (`fs` module)** – Reading and writing binary files (images, PDFs, videos).
- 🌐 **Networking** – Working with raw packets over **TCP, UDP, and WebSockets**.
- 🌊 **Streams** – Processing large data sources incrementally in small **chunks**.
