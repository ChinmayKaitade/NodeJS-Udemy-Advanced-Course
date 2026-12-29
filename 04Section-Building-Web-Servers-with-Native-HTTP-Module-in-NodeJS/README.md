# 🌐 Section 04: Building Web Servers with Native HTTP Module in Node.js

> Structured notes on the **HTTP Protocol**, client–server communication, HTTP methods, status codes, request handling, URL anatomy, and building web servers natively in Node.js.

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

| Stage | Purpose |
| --- | --- |
| **1. Client Request** | Sends an HTTP request (method, URL/path, headers, optional body) to the server |
| **2. Authentication** | Verifies the identity of the client (e.g., JWT, session cookie, API key) |
| **3. Authorization** | Checks permissions/roles to confirm the client can access the requested resource |
| **4. Validation** | Ensures incoming payloads, query params, and headers meet expected rules |
| **5. Processing & DB Query** | Executes business logic and reads/writes data in a database (**PostgreSQL**, **MongoDB**, **MySQL**, etc.) |
| **6. HTTP Response** | Sends the result back to the client with a status code, headers, and response body |

---

## 🚦 HTTP Methods and Status Codes Explained for Backend Developers

### ⏱️ The Response Cycle

```text
💻 Client ──── Request (e.g., takes 5 sec) ────► 🟢 Server
💻 Client ◄────────── Response Sent Back ─────── 🟢 Server
               (Connection Closed)
```

1. The **client** opens a connection and sends a request using an **HTTP method**.
2. The **server** processes the request and sends back a response along with a **status code**.
3. The **client** receives the response and the connection is closed.

### 🛠️ Common HTTP Methods

HTTP methods tell the server **what action** the client wants to perform on a resource:

| Method | Purpose | Real-World Examples |
| --- | --- | --- |
| **`GET`** | Retrieve/fetch data from the server | See all tweets, watch a video, read comments |
| **`POST`** | Send new data to the server to create a resource | Create a tweet, upload a video, post a comment |
| **`PUT`** | Replace an entire existing resource | Overwrite a user profile with updated fields |
| **`PATCH`** | Partially update existing data | Edit a tweet's text, change a username |
| **`DELETE`** | Remove data from the server | Delete a tweet, remove a comment |

### 🏷️ HTTP Status Codes

Status codes indicate **what kind of response** the server returned (success, redirect, or error).

#### 📂 Status Code Categories

| Range | Category | Meaning |
| --- | --- | --- |
| **`1XX`** | **Informational** | Request received; continuing process |
| **`2XX`** | **Successful** | Request was successfully received, understood, and accepted |
| **`3XX`** | **Redirection** | Further action needs to be taken to complete the request |
| **`4XX`** | **Client Error** | Request contains bad syntax or cannot be fulfilled by the server |
| **`5XX`** | **Server Error** | Server failed to fulfill an apparently valid request |

#### ⭐ Most Common Status Codes

| Code | Name | When It's Used |
| --- | --- | --- |
| **`200`** | **OK** | Request succeeded (e.g., data fetched successfully) |
| **`201`** | **Created** | Request succeeded and a new resource was created (e.g., after `POST`) |
| **`301`** | **Moved Permanently (Redirect)** | Resource has permanently moved to a new URL |
| **`400`** | **Bad Request** | Client sent invalid or malformed data |
| **`404`** | **Not Found** | Requested resource or route does not exist |
| **`500`** | **Internal Server Error** | Something went wrong on the server side |

---

## 🛠️ Creating a Basic HTTP Server with Core Node.js Modules

Node.js provides a built-in **`http`** module that lets you create web servers natively without installing any external packages.

### 💻 Code Example (`index.js`)

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
  console.log(`Incoming Request`);

  res.writeHead(200);
  res.end(`Thanks for visiting my server :)`);
});

server.listen(8000, () => {
  console.log(`HTTP server is up and running on port 8000`);
});
```

### 🔍 How It Works

| Part | Purpose |
| --- | --- |
| **`require("http")`** | Imports Node.js's built-in HTTP module |
| **`http.createServer((req, res) => ...)`** | Creates an HTTP server and registers a callback that runs on every incoming request |
| **`req` (Request)** | Contains incoming request details (method, URL, headers, body stream) |
| **`res` (Response)** | Used to construct and send the response back to the client |
| **`res.writeHead(200)`** | Sets the HTTP status code (`200 OK`) and optional response headers |
| **`res.end(...)`** | Sends the final response body and closes the response stream |
| **`server.listen(8000, cb)`** | Starts the server listening for incoming connections on port `8000` |

### ▶️ Running & Testing the Server

1. Start the server in your terminal:
```bash
node index.js
```


**Terminal Output:**
```text
HTTP server is up and running on port 8000
```


2. Open **`http://localhost:8000`** in your browser (or send a `GET` request via Postman / `curl`).
* **Browser Output:** `Thanks for visiting my server :)`
* **Terminal Log:** `Incoming Request`



---

## 🔍 Deep Dive into HTTP Request Handling and Server Routing in Node.js

> Reference Article: 📖 **[What is HTTP? — Cloudflare Learning](https://www.cloudflare.com/learning/ddos/glossary/hypertext-transfer-protocol-http/)**

### 📨 Anatomy of an HTTP Request & Response

Every communication between a client and server consists of structured components:

| Component | Description |
| --- | --- |
| **HTTP Method** | Defines the action to perform (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) |
| **HTTP Request Headers** | Key–value metadata sent with the request (e.g., `Content-Type`, `Authorization`, `User-Agent`, `Cookie`) |
| **HTTP Request Body** | Optional payload sent to the server (commonly JSON or form data in `POST`/`PUT`/`PATCH` requests) |
| **HTTP Response** | The data returned by the server (HTML, JSON, plain text, or binary data) along with response headers |
| **HTTP Status Code** | Numeric code indicating the outcome of the request (`200`, `201`, `400`, `404`, `500`, etc.) |

### 🌐 Anatomy of a URL

```text
[https://api.example.com/users/profile?role=admin&page=2](https://api.example.com/users/profile?role=admin&page=2)
└──┬──┘ └┬┘ └────┬────┘ └─────┬──────┘ └───────┬───────┘
Scheme   │    Apex /        Path          Query Parameters
      Subdomain  Naked Domain
```

| Part | Example | Description |
| --- | --- | --- |
| **Scheme** | `https://` or `http://` | Protocol used to communicate with the server |
| **Subdomain** | `api.` *(or `www.`)* | Optional prefix pointing to a specific service or section of the domain |
| **Naked / Apex Domain** | `example.com` | Root domain name registered without any subdomain |
| **Path** | `/users/profile` | Identifies the specific route or resource on the server |
| **Query Parameters** | `?role=admin&page=2` | Key–value pairs after `?` separated by `&`, used for filtering, sorting, or pagination |

