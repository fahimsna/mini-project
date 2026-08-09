# Mini Project 1 - Student Management API

A RESTful Student Management API built with Node.js, Express.js, MongoDB, and Mongoose. The project demonstrates CRUD operations, route-controller separation, middleware, and error handling.

## Features

- Create student records
- Get all students
- Get a student by ID
- Update student records
- Partial update using PATCH
- Delete student records
- MongoDB database integration
- Mongoose schema and validation
- Routes and controllers
- Middleware
- Error handling
- RESTful API structure

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Project Structure

```text
studentApi/
├── controllers/
│   └── studentController.js
├── middleware/
│   └── ...
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## API Endpoints

| Method | Endpoint               | Description                |
| ------ | ---------------------- | -------------------------- |
| GET    | `/api/students`        | Get all students           |
| GET    | `/api/students/:id`    | Get student by ID          |
| POST   | `/api/students/insert` | Create a student           |
| PUT    | `/api/students/:id`    | Update a student           |
| PATCH  | `/api/students/:id`    | Partially update a student |
| DELETE | `/api/students/:id`    | Delete a student           |

## Student Data

A student record contains information such as:

```json
{
  "name": "Fahim",
  "department": "CSE"
}
```

## CRUD Operations

### Create

```text
POST /api/students/insert
```

Creates a new student record in MongoDB.

### Read

```text
GET /api/students
GET /api/students/:id
```

Retrieves all students or a specific student by ID.

### Update

```text
PUT /api/students/:id
PATCH /api/students/:id
```

`PUT` is used for updating a student record, while `PATCH` can be used for a partial update.

### Delete

```text
DELETE /api/students/:id
```

Deletes a student record from the database.

## Architecture

The project follows a simple route-controller-model structure:

```text
Client / Postman
       ↓
     Routes
       ↓
   Controllers
       ↓
     Model
       ↓
    MongoDB
```

This separation keeps routing, business logic, and database operations organized.

## MongoDB & Mongoose

Mongoose is used to:

- Define the student schema
- Validate required fields
- Create and query student documents
- Update documents
- Delete documents

## Error Handling

The API handles common errors such as:

- Student not found
- Missing required fields
- Invalid request data
- Database errors
- Validation errors

Example response:

```json
{
  "status": 0,
  "message": "Student not found"
}
```

## Testing

The API was tested using Postman.

Tested operations include:

- Creating students
- Retrieving students
- Retrieving students by ID
- Updating students
- Partial updates
- Deleting students
- Validation and error responses

## Environment Variables

Create a `.env` file containing your MongoDB connection and server configuration.

Example:

```env
PORT=8005
DBURL=your_mongodb_connection_string
```

Never commit `.env` to GitHub.

## Installation

Install the project dependencies:

```bash
npm install
```

Start the server:

```bash
node server.js
```

For development with nodemon:

```bash
nodemon server.js
```

The API runs on:

```text
http://localhost:8005
```
