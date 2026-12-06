# Lab 12 – Library Management System (MERN Stack Mini Project)

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

Full-stack **Library Management System** built with **MongoDB, Express.js, React.js (Vite), and Node.js**.

## Project Structure

```text
Lab_12/
├── backend/
│   ├── models/Book.js
│   ├── routes/bookRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/App.jsx
    ├── src/main.jsx
    ├── src/style.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Features
- Add, view, update, and delete books
- Search books by title, author, ISBN, or category
- Display total book titles and total copies
- Persist records in MongoDB via Mongoose

## 1. Start the Backend
```bash
cd backend
npm install
# Configure PORT=5000 and MONGODB_URI=mongodb://127.0.0.1:27017/LibraryDB in .env
npm run dev
```
API runs at `http://localhost:5000`.

## 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL printed in the terminal (typically `http://localhost:5173`).

## REST API Endpoints (`http://localhost:5000/api/books`)

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/books` | Add a book |
| `GET` | `/api/books` | Get all books (supports `?search=keyword`) |
| `GET` | `/api/books/:id` | Get one book by MongoDB `_id` |
| `PUT` | `/api/books/:id` | Update a book |
| `DELETE` | `/api/books/:id` | Delete a book |
