# Backend Development Fundamentals – Lab 9

**Student Name:** Sujal Sharma  
**Roll Number:** 252U1R9152  
**Section:** CSE GEN AI - 2C  
**Module:** 09 – Backend Development Fundamentals

## Overview

This repository contains two practical implementations from Module 09:

1. Book Library Management System
2. Movie Management System

Both practicals use Node.js, Express.js, MongoDB, and Mongoose to develop REST APIs for managing records.

## Project Structure

```text
Backend Lab 9/
│
├── book_library_management/
│   ├── controllers/
│   ├── models/
│   ├── results/
│   ├── routes/
│   └── server.js
│
├── movie_management_system/
│   ├── controllers/
│   ├── models/
│   ├── results/
│   ├── routes/
│   └── server.js
│
├── screenshots/
│   ├── book_library_question.png
│   ├── book_library_testcases.png
│   ├── book_library_output.png
│   ├── movie_management_question.png
│   ├── movie_management_testcases.png
│   └── movie_management_output.png
│
└── README.md
```

---

## Practical 1 – Book Library Management System

The Book Library Management System is a REST API developed using Express.js, MongoDB, and Mongoose.

The Book schema includes the following fields:

- **bookId:** Unique identifier for each book.
- **title:** Title of the book.
- **author:** Author of the book.
- **isbn:** Unique ISBN number.
- **price:** Price of the book.

The API supports book creation, retrieval, updating, and deletion.

### Question

![Book Library Management Question](screenshots/book_library_question.png)

### Test Cases

![Book Library Management Test Cases](screenshots/book_library_testcases.png)

### Output

![Book Library Management Output](screenshots/book_library_output.png)

---

## Practical 2 – Movie Management System

The Movie Management System is a REST API developed using Express.js, MongoDB, and Mongoose.

The practical uses a predefined Movie schema and includes controller and route handling for CRUD operations, filtering, and sorting.

### Question

![Movie Management Question](screenshots/movie_management_question.png)

### Test Cases

![Movie Management Test Cases](screenshots/movie_management_testcases.png)

### Output

![Movie Management Output](screenshots/movie_management_output.png)

---

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling library.
- **dotenv** – Environment variable configuration.

## Configuration

The Book Library Management System uses the `MONGODB_URL` environment variable for its MongoDB connection.

The Movie Management System also connects to MongoDB using `MONGODB_URL`.

## Conclusion

This lab covers the development of two REST API-based applications: Book Library Management System and Movie Management System. It provides practical experience with backend server setup, MongoDB connectivity, CRUD operations, filtering, sorting, and API testing.