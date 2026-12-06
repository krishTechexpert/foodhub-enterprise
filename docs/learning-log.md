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


# Day 5

## Date

05-Dec-2026

---

## Topics Learned

### Async Programming

Learned why backend applications use asynchronous operations.

Real-world examples:

- Database queries
- Redis operations
- JWT verification
- API calls
- File uploads

Example:

```ts
export const getHealthStatus = async () => {
  return {
    status: "UP",
  };
};
```

---

### Promise

Concept:

```text
A value that will be available now or in the future.
```

Learned:

```ts
Promise.resolve()
Promise.reject()
```

---

### async and await

Before:

```ts
promise.then(...)
```

After:

```ts
const data = await promise;
```

Benefits:

- Cleaner code
- Easier readability
- Sequential flow

---

### Async Service Layer

Created async service methods.

Example:

```ts
export const getHealthStatus = async () => {
  return {
    status: "UP",
  };
};
```

---

### Async Controller

Learned:

```ts
await
```

can only be used inside:

```ts
async function
```

Example:

```ts
export const getHealth = async (
  req,
  res
) => {

  const data =
    await getHealthStatus();

  return res.json(data);

};
```

---

### Error Propagation

Flow:

```text
Service
 ↓
Throw Error
 ↓
Controller
 ↓
next(error)
 ↓
Global Error Middleware
 ↓
Response
```

---

### AppError

Created custom error class.

```ts
export class AppError
extends Error {

  constructor(
    public statusCode: number,
    message: string
  ) {

    super(message);

  }

}
```

Concepts Learned:

- extends
- inheritance
- parent class
- child class
- super()
- instanceof

---

### Error vs AppError

Normal System Error:

```ts
throw new Error(
  "Database Down"
);
```

Custom Application Error:

```ts
throw new AppError(
  404,
  "Food Not Found"
);
```

Benefits:

- Correct HTTP status code
- Better error classification
- Cleaner error handling

---

### Async Error Handling

Traditional approach:

```ts
try {

}
catch(error){

  next(error);

}
```

Problem:

```text
Repeated in every controller
```

---

### asyncHandler Utility

Created:

```text
src/utils/async-handler.ts
```

Purpose:

```text
Catch async errors automatically
```

Implementation:

```ts
export const asyncHandler =
  (fn: Function) =>
  (req, res, next) => {

    Promise.resolve(
      fn(req, res, next)
    ).catch(next);

  };
```

Benefits:

- Eliminates repetitive try/catch
- Cleaner controllers
- Centralized error flow

---

### Higher Order Function (HOF)

Learned:

A Higher Order Function is a function that:

- Accepts another function
- Returns another function

Example:

```ts
asyncHandler(fn)
```

Why asyncHandler is HOF:

```ts
Accepts fn
Returns function
```

---

### Closure

Learned:

Returned functions remember variables from their parent scope even after the parent function has finished execution.

Example:

```ts
asyncHandler(getHealth)
```

The returned function remembers:

```ts
fn = getHealth
```

using closure.

---

### Request Lifecycle With asyncHandler

```text
Request
 ↓
Route
 ↓
asyncHandler
 ↓
Controller
 ↓
Service
 ↓
Error ?
 ↓
next(error)
 ↓
Global Error Middleware
 ↓
Response
```

---

## Important Backend Principles

### Thin Controller

Controller should:

- Read request
- Call service
- Return response

Avoid:

- Business logic
- Database logic
- Validation logic

---

### Fat Service

Service should contain:

- Business rules
- Calculations
- Processing logic

---

### Separation of Concerns

Route:

```text
Mapping
```

Controller:

```text
HTTP Layer
```

Service:

```text
Business Layer
```

Middleware:

```text
Cross-cutting concerns
```

Error Handler:

```text
Exception management
```

---

## Project Status

Completed:

- [x] Express Setup
- [x] TypeScript Setup
- [x] Middleware
- [x] Route Layer
- [x] Controller Layer
- [x] Service Layer
- [x] Environment Configuration
- [x] Global Error Handling
- [x] AppError
- [x] Async Programming
- [x] Async Error Handling
- [x] asyncHandler Utility
- [x] Higher Order Functions
- [x] Closures

Current Phase:

Backend Foundation (Completed)

---

## Next Session Goals

- Request Validation
- Zod
- Validation Middleware
- API Response Standardization
- HTTP Status Codes
- Authentication Flow
- JWT Basics

### Validate Middleware

Created:

```text
src/middlewares/validate.middleware.ts
```

Implementation:

```ts
import {
  Request,
  Response,
  NextFunction,
} from "express";

import { z } from "zod";

import AppError from "../utills/app-error.js";

export const validate =
  (schema: z.ZodType) =>
  (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    const result =
      schema.safeParse(req.body);

    if (!result.success) {

      const message =
        result.error.issues
          .map(issue => issue.message)
          .join(",");

      return next(
        new AppError(
          400,
          message
        )
      );
    }

    next();
  };
```

#### Responsibilities

- Validate incoming request body.
- Prevent invalid requests from reaching controllers.
- Generate standardized validation errors.
- Forward validation failures to Global Error Middleware.

---

#### Why Middleware?

Without middleware:

```text
Controller A
Validation Code

Controller B
Validation Code

Controller C
Validation Code
```

Duplicate code.

---

With middleware:

```text
Request
 ↓
Validate Middleware
 ↓
Controller
 ↓
Service
```

Validation logic is reusable.

---

#### Why Higher Order Function?

```ts
validate(registerSchema)
```

The function accepts:

```ts
schema
```

and returns another function:

```ts
(req, res, next) => {}
```

Therefore:

```text
Higher Order Function (HOF)
```

---

#### Why Closure?

When application starts:

```ts
validate(registerSchema)
```

the returned middleware remembers:

```ts
registerSchema
```

through closure.

Later when requests arrive:

```http
POST /auth/register
```

the middleware still has access to:

```ts
registerSchema
```

even though the outer function execution finished long ago.

---

#### Success Flow

```text
Request
 ↓
safeParse()
 ↓
success = true
 ↓
next()
 ↓
Controller
 ↓
Service
 ↓
Response
```

---

#### Failure Flow

```text
Request
 ↓
safeParse()
 ↓
success = false
 ↓
AppError(400)
 ↓
next(error)
 ↓
Global Error Middleware
 ↓
400 Bad Request
```

---

#### Route Usage

```ts
router.post(
  "/register",
  validate(registerSchema),
  register
);
```

Execution Order:

```text
1. Validation Middleware
2. Controller
3. Service
4. Response
```

Controller executes only if validation succeeds.

# Day 6 (Part 2)

## Topics Learned

### Session-Based Authentication

Implemented:

```text
POST /auth/login
GET /auth/profile
```

Flow:

```text
User Login
 ↓
Server Creates Session
 ↓
Session Stored In Memory
 ↓
Session ID Returned
```

---

### Session Store

Created:

```text
src/services/session.service.ts
```

Used:

```ts
const sessions =
  new Map<string, Session>();
```

Purpose:

Store active user sessions.

Example:

```text
session-id
      ↓
User Data
```

---

### Session Creation

Implemented:

```ts
createSession()
```

Responsibilities:

- Generate Session ID
- Store User Information
- Return Session ID

---

### Session Lookup

Implemented:

```ts
getSession()
```

Purpose:

Retrieve user information from session store.

---

### Protected Routes

Created:

```text
GET /auth/profile
```

Access requires:

```http
session-id
```

header.

---

### Session Middleware

Created:

```text
src/middlewares/session.middleware.ts
```

Responsibilities:

- Read session-id header
- Validate session exists
- Load current user
- Attach user to request

Example:

```ts
(req as any).user
```

---

### Authentication Flow

Login:

```http
POST /auth/login
```

Response:

```json
{
  "success": true,
  "sessionId": "..."
}
```

---

Protected Route:

```http
GET /auth/profile
```

Header:

```http
session-id: <session-id>
```

Response:

```json
{
  "success": true,
  "user": {
    "userId": 1,
    "email": "krishna@gmail.com"
  }
}
```

---

### Stateful Authentication

Session Authentication is:

```text
Stateful
```

Reason:

Server stores login state.

Example:

```text
session-id
      ↓
user data
```

stored on server.

---

### Stateless Authentication

JWT Authentication is:

```text
Stateless
```

Reason:

Server does not store login state.

Token contains user information and is verified using a secret key.

---

### Session Authentication Problems

#### Problem 1: Server Restart

Current implementation uses:

```ts
Map()
```

stored in memory.

After:

```bash
Ctrl + C
npm run dev
```

all sessions disappear.

Result:

```json
{
  "success": false,
  "message": "Invalid session"
}
```

---

#### Problem 2: Horizontal Scaling

Example:

```text
Server A
Server B
```

Session created on:

```text
Server A
```

Request reaches:

```text
Server B
```

Session unavailable.

Solution:

```text
Redis
Database
Distributed Cache
```

---

#### Problem 3: Server Memory Usage

Server must store:

```text
All active sessions
```

As users grow:

```text
More sessions
More memory
More infrastructure
```

---

### Why Banks Often Use Sessions

Advantages:

- Immediate logout
- Session revocation
- Device tracking
- Audit logging
- Fraud detection

Example:

```text
Delete session
 ↓
User instantly logged out
```

Financial systems often use:

```text
Redis-backed Sessions
Hybrid Token + Session Architecture
```

instead of pure JWT.

---

### Session vs JWT

Session:

```text
State stored on server
```

JWT:

```text
State stored in token
```

Session:

```text
Stateful
```

JWT:

```text
Stateless
```

---

## Key Learning

JWT was created to solve many scaling and state-management problems present in traditional session authentication systems.