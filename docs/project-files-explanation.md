# Project Files Explanation

## package.json

Purpose:
Manages project metadata, dependencies, scripts, and project configuration.

Examples:
- npm install
- npm run dev
- npm run build

Why We Need It:
Without package.json, Node.js cannot manage project dependencies consistently.

---

## tsconfig.json

Purpose:
Configuration file for TypeScript.

Why We Need It:
TypeScript must be converted into JavaScript before Node.js can execute it.

Responsibilities:
- Defines source folder
- Defines output folder
- Enables strict type checking
- Controls JavaScript version generation

Example:

src/app.ts
      ↓
TypeScript Compiler
      ↓
dist/app.js

Benefits:
- Better code quality
- Compile-time error detection
- Safer refactoring
- Consistent team standards

---

## .env

Purpose:
Stores environment-specific configuration.

Examples:

PORT=5000
JWT_SECRET=mysecret
DB_HOST=localhost

Why We Need It:
Keeps sensitive data outside source code.

Benefits:
- Security
- Different configuration per environment
- Easy deployment

---

## .gitignore

Purpose:
Tells Git which files/folders should not be committed.

Examples:

node_modules/
dist/
.env

Why We Need It:
Avoids committing generated files and sensitive information.

---

## README.md

Purpose:
Project documentation and onboarding guide.

Why We Need It:
Allows new developers to understand the project quickly.

---

## project-status.md

Purpose:
Tracks current project progress.

Why We Need It:
Helps continue development across multiple sessions.

---

## master-roadmap.md

Purpose:
Lists all planned phases and milestones.

Why We Need It:
Acts as a project blueprint.

---

## learning-log.md

Purpose:
Personal learning journal.

Why We Need It:
Tracks lessons learned, challenges, and achievements.