# miniproject2

## Project Overview
`miniproject2` is a Node.js + Express + MongoDB (Mongoose) REST API project for managing employee data.  
It demonstrates the **CREATE operation** for adding employee records and includes schema validation, environment variable security, and a professional folder structure.

## What We Did in the Project

### Project Setup
- Created a Node.js project named `miniproject2`.
- Installed required dependencies:
  - **Express** → for creating the server and handling routes
  - **Mongoose** → to interact with MongoDB
  - **dotenv** → to keep sensitive info (like database connection) safe
  - **Nodemon** → to automatically restart server during development

### Folder Structure
Organized project using MEN (MongoDB, Express, Node) structure:
- `models/` → contains the Employee schema
- `controllers/` → contains logic to handle requests
- `routes/` → defines the API endpoints
- `config/` → database connection setup
- `server.js` → main server file

### MongoDB Setup
- Created a MongoDB Atlas cloud database
- Made a collection called `employees`
- Stored connection string in `.env` for security

### Mongoose Schema
- Defined a blueprint for employee documents (`Employee.js`) with fields:
  - `firstName`, `lastName`, `email`, `position`, `salary`, `isActive`
- Added validation rules: required fields, unique email, minimum salary, default value for `isActive`

### Implemented CREATE Operation
- Created an API endpoint to add new employee records:
  - **POST /api/employees**
- Receives JSON data from Postman and saves it in MongoDB
- Returns a confirmation response with the inserted document

### Testing
- Used Postman extension in VS Code to test API:
  - Sent POST request to create employee
  - Checked response JSON to confirm it worked
  - Verified data in MongoDB Atlas collection
