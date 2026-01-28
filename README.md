# Employee API Task – F-FERM Digital Labs

This project is developed as part of Round 1 technical task assessment.

## Tech Stack
- React (Vite)
- Axios
- React Router DOM

## Implemented Features
- User Registration
- User Login
- Token-based Authorization
- Add Department
- List Departments
- Delete Department

## Authorization
As instructed, the token is passed directly in the request header:

Authorization: <token>

Bearer token format is NOT used.

## API Base URL
https://employee-react.onrender.com/emp

## Project Structure
- src/api – Axios configuration
- src/pages – Register, Login, Departments pages
- App.jsx – Routing setup

## How to Run the Project
1. Clone the repository
2. Navigate to the project folder
3. Install dependencies  
   npm install
4. Start the development server  
   npm run dev

## Notes
- Token is stored in localStorage
- Axios interceptor is used to attach the Authorization header automatically
- Project structure is kept minimal as per task requirement
