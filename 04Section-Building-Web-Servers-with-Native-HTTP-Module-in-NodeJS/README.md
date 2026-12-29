# 🌐 Section 04: Building Web Servers with Native HTTP Module in Node.js

> Structured notes on the **HTTP Protocol**, client–server communication, and how Node.js handles incoming web requests natively.

---

## 📌 Introduction to HTTP Protocol & Its Role in Web Communication

### What is HTTP?

**HTTP (Hypertext Transfer Protocol)** is the foundational application-layer protocol used for transferring data (HTML, JSON, images, files, etc.) between a **client** (browser, mobile app, Postman, `curl`) and a **server** over the web.

### 🔄 The Client–Server Request/Response Lifecycle

```text
💻 Client (Request)
        │
        ▼
🟢 HTTP Server (Node.js)
   ├── 🔐 1. Authentication  (Who is the user?)
   ├── 🛡️ 2. Authorization   (Are they allowed to do this?)
   ├── ✅ 3. Validation      (Is the incoming data valid?)
   └── ⚙️ 4. Processing      (Business logic)
        │
        ▼
🗄️ Database (PostgreSQL, MongoDB, MySQL, etc.)
        │
        ▼
🟢 Server (Formats Response — JSON / HTML / Status Code)
        │
        ▼
💻 Client (Receives Response)

```

### 🔑 Key Steps in Server-Side Processing

| Stage                        | Purpose                                                                                                    |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **1. Client Request**        | Sends an HTTP request (method, URL/path, headers, optional body) to the server                             |
| **2. Authentication**        | Verifies the identity of the client (e.g., JWT, session cookie, API key)                                   |
| **3. Authorization**         | Checks permissions/roles to confirm the client can access the requested resource                           |
| **4. Validation**            | Ensures incoming payloads, query params, and headers meet expected rules                                   |
| **5. Processing & DB Query** | Executes business logic and reads/writes data in a database (**PostgreSQL**, **MongoDB**, **MySQL**, etc.) |
| **6. HTTP Response**         | Sends the result back to the client with a status code, headers, and response body                         |
