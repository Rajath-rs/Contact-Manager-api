# MyContacts Backend API

A RESTful API for managing contacts with user authentication built using Node.js, Express, and MongoDB.

## Features
- User registration and login with JWT authentication
- Secure password hashing with bcrypt
- CRUD operations for contacts
- Protected routes with token validation
- MongoDB database integration

## Tech Stack
- Node.js v22.x
- Express.js v5.1.0
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password security

## Installation
1. Clone the repository
2. Run `npm install`
3. Create `.env` file with required variables
4. Run `npm run dev`

## API Endpoints
- POST /api/users/register - Register new user
- POST /api/users/login - Login user
- GET /api/users/current - Get current user
- GET /api/contacts - Get all contacts
- POST /api/contacts - Create contact
- PUT /api/contacts/:id - Update contact
- DELETE /api/contacts/:id - Delete contact



