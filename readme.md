# Auth API

A RESTful API built with Node.js and Express implementing modern authentication standards.

## Tech Stack
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (jsonwebtoken)
- bcrypt

## Endpoints

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | /api/auth/register | Register a new user | No |
| POST | /api/auth/login | Login and receive JWT | No |
| GET | /api/protected/data | Access protected data | Yes |

## Auth
Protected routes require a Bearer token in the Authorization header:

Authorization: Bearer yourtoken

## Setup

```bash
npm install
node index.js
```

Add to `.env`:


MONGO_URI=your_connection_string
JWT_SECRET=your_secret_key

Server runs on `http://localhost:3000`