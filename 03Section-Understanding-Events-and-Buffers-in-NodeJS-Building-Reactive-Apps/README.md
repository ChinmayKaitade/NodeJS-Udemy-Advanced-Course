# ⚡ Section 03: Understanding Events and Buffers in Node.js — Building Reactive Apps

> Structured notes on **Node.js Events**, the `EventEmitter` class, and why event-driven architecture powers reactive backend applications.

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
