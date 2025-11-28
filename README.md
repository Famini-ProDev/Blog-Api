# Blog API (Node.js + Express + MongoDB)

A clean and modular Blog REST API built with Node.js, Express, and MongoDB using a service–controller architecture.  
Supports user authentication (JWT + Refresh Tokens), profile management, admin routes, posts, categories, and pagination.

---

## Features

### Authentication & Users
- User registration & login
- Access & refresh token system
- Logout (refresh token invalidation)
- Protected routes using auth middleware
- Role-based access (admin middleware)
- Profile read/update
- Admin: list all users with pagination

### Blog System
- CRUD posts
- CRUD categories
- Filtering posts by category
- Pagination
- Clean service layer logic

---

## Project Structure

```
src/
 ├── controllers/
 ├── services/
 ├── models/
 ├── routes/
 ├── middlewares/
 ├── utils/
 └── server.js
```

---

## Environment Variables

Create a `.env` file:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/blog-api
ACCESS_TOKEN_SECRET=your_access_secret
REFRESH_TOKEN_SECRET=your_refresh_secret
```

---

## API Endpoints

### **User Authentication — `/api/users`**

| Method | Route         | Description |
|--------|---------------|-------------|
| POST   | /register     | Register a new user |
| POST   | /login        | Login and get tokens |
| POST   | /token        | Get new access token |
| POST   | /logout       | Logout user |
| GET    | /me           | Get user profile |
| PUT    | /me           | Update profile |
| GET    | /             | Admin: list users |

---

### **Posts — `/api/posts`**

| Method | Route             | Description |
|--------|-------------------|-------------|
| POST   | /                 | Create post |
| GET    | /                 | Get all posts |
| GET    | /:id              | Get post by ID |
| PUT    | /:id              | Update post |
| DELETE | /:id              | Delete post |

---

### **Categories — `/api/categories`**

| Method | Route             | Description |
|--------|-------------------|-------------|
| POST   | /                 | Create category |
| GET    | /                 | Get all categories |
| PUT    | /:id              | Update category |
| DELETE | /:id              | Delete category |

---

## Postman Collection

Import this collection:

```
postman/Blog-API.postman_collection.json
```

Includes all:
- `/api/users/*` auth routes  
- `/api/posts/*`  
- `/api/categories/*`

---

## Run Project

```
npm install
npm run dev
```

---

## Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Access/Refresh Authentication
- Bcrypt
- Joi Validation
- Nodemon (dev)

