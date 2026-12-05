## Day 1 Notes

### Concepts Learned

- npm vs npx
- Local vs Global packages
- package.json
- package-lock.json
- Semantic Versioning (^)
- Dependencies vs DevDependencies
- npm install
- npm ci
- Dependency Resolution

### Key Learning

npm install performs dependency resolution.

npm ci skips dependency resolution and installs exact versions from package-lock.json.


# Learning Log

## Day 2

### Date

03-Dec-2026

---

## Topics Learned

### Node Package Management

- package.json
- package-lock.json
- npm install
- npm ci
- dependency resolution
- semantic versioning (^)
- dependencies vs devDependencies

### npm vs npx

Learned the difference between:

- npm install package
- npx execute package

Examples:

```bash
npm install express
npx tsc --init
```

---

### Local vs Global Packages

Local Installation:

```bash
npm install express
```

Installed under:

```text
node_modules/
```

for a specific project.

Global Installation:

```bash
npm install -g package-name
```

Available system-wide.

---

### TypeScript

Learned:

- Why TypeScript is needed
- What tsconfig.json does
- TypeScript compilation flow

```text
server.ts
↓
TypeScript Compiler
↓
server.js
↓
Node.js
```

---

### Type Definitions

Installed:

```bash
npm install -D @types/node
npm install -D @types/express
```

Learned why TypeScript needs type definitions for:

- process
- fs
- path
- Request
- Response

---

### Express Basics

Installed:

```bash
npm install express
```

Created first Express server.

---

### Request Lifecycle

```text
Client
↓
Request
↓
Middleware
↓
Route Handler
↓
Response
```

---

### Middleware

Learned:

```ts
app.use(...)
```

Purpose:

- Logging
- Authentication
- Validation
- Error Handling

Importance of:

```ts
next()
```

Without next():

```text
Request Stops
```

---

### express.json()

Purpose:

Parse request JSON body and populate:

```ts
req.body
```

Learned:

Without:

```ts
app.use(express.json());
```

```ts
req.body
```

returns:

```text
undefined
```

---

### Request Data Sources

#### req.body

Example:

```http
POST /login
```

```json
{
  "email": "krishna@gmail.com"
}
```

Access:

```ts
req.body.email
```

---

#### req.query

Example:

```http
GET /foods?page=1&limit=10
```

Access:

```ts
req.query.page
```

---

#### req.params

Example:

```http
GET /foods/100
```

Access:

```ts
req.params.id
```

---

### Express Server Setup

Installed:

```bash
npm install -D tsx
```

Removed:

```bash
ts-node
nodemon
```

Used:

```json
"dev": "tsx watch src/server.ts"
```

Benefits:

- Simpler
- Faster
- Better modern TypeScript support

---

### Git Knowledge

Learned:

- Why node_modules should not be committed
- Why dist folder should not be committed
- Purpose of .gitignore

---

### CLI Options

Learned:

```text
-D          => --save-dev
-g          => --global
-l          => --list
-s          => --short
```

Rule:

```text
-  => Short Option

-- => Long Option
```

---

## Project Progress

Completed:

- [x] GitHub Repository
- [x] Backend Initialization
- [x] Express Installation
- [x] TypeScript Installation
- [x] Type Definitions
- [x] Express Server Setup
- [x] Health Check Endpoint
- [x] Middleware Basics
- [x] req.body
- [x] req.query
- [x] req.params
- [x] Enterprise Folder Structure

Current Status:

Phase 1 - Backend Foundation

---

## Next Session Goals

- app.ts vs server.ts
- Router
- Controller
- Service
- Route → Controller → Service Flow
- Environment Variables
- Config Module
- Error Handling Architecture


# Day 4

## Topics Learned

### Environment Variables

- dotenv
- .env
- .env.example
- process.env

### Configuration Layer

Created:

src/config/env.ts

Benefits:

- Centralized configuration
- Avoid hardcoded values
- Easier deployment

---

### Build Time vs Runtime

Build Time:

- TypeScript
- tsx
- ESLint
- Prettier
- @types/*

Runtime:

- Express
- dotenv
- jsonwebtoken
- bcrypt
- redis

---

### Git Ignore

Learned:

.gitignore only ignores new files.

Already tracked files require:

git rm --cached fileName

Example:

git rm --cached .env

---

### Global Error Handling

Created:

error.middleware.ts

Benefits:

- Centralized error handling
- No repeated try/catch in controllers
- Consistent API responses

---

### Custom Error Class

Created:

AppError

Concepts Learned:

- extends Error
- super()
- Parent Class vs Child Class
- instanceof

Example:

throw new AppError(
  404,
  "Food not found"
);

---

### Enterprise Architecture

Route
 ↓
Controller
 ↓
Service
 ↓
Error Middleware

Controller:

- Handles HTTP

Service:

- Handles Business Logic

Error Middleware:

- Handles Exceptions

---

## Project Status

Completed:

- [x] Express Setup
- [x] TypeScript Setup
- [x] Middleware
- [x] Route Layer
- [x] Controller Layer
- [x] Service Layer
- [x] Environment Variables
- [x] Global Error Handling
- [x] Custom Error Handling

Current Phase:

Backend Foundation