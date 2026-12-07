# COMP3123 Assignment 2
**Programmer:** Becky Pollard

**Student ID:** 100996193

## Project Live Deployments and Repositories
* **Frontend (Netlify):** https://beckypollard-comp3123-assignment2.netlify.app
* **Frontend (GitHub Repo):** https://github.com/BeckyPollard/100996193_COMP3123_Assignment2
* **Backend API (Render):** https://one00996193-comp3123-assignment1.onrender.com/
* **API Health Check:** https://one00996193-comp3123-assignment1.onrender.com/health
* **Backend (GitHub Repo):** https://github.com/BeckyPollard/100996193_COMP3123_Assignment1

## Project Overview
This application was created for learning purposes.

A full-stack MERN employee management system built on top of the Assignment 1 REST API. Features include a React frontend, profile picture uploads, search by department/position, strict CORS policies, and cloud deployments across Netlify, Render, and MongoDB Atlas.

## Tech Stack
* **Frontend:** React, React Router, Vite, Axios, Custom CSS, Netlify
* **Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, Render
* **File Uploads:** Multer
* **Security & Auth:** JWT, bcrypt, helmet, cors, express-rate-limit, express-validator

The frontend communicates with the Express REST API via HTTPS and Axios (attaching JWTs and form data), while the backend handles validation, middleware processing, and database interactions with MongoDB Atlas.

## Installation & Local Development
### Clone the Repository
```
git clone https://github.com/BeckyPollard/100996193_COMP3123_Assignment1.git
git clone https://github.com/BeckyPollard/100996193_COMP3123_Assignment2.git
```

### Install Project Dependencies
```
npm i
```

### Run The Backend and Frontend

#### Backend Setup

Configure your `.env` file based on `.env.example`.

Start the server using `npm run dev` (development) or `npm start` (runs on port 3000).

#### Frontend Setup

Run `npm install`, configure `.env`, and start with `npm run dev` (runs on port 3333).

## API Testing
Import the provided Postman collection, set your base URL, and test endpoints using the returned bearer tokens for your logins.


## Configure Environment Variables
Create a file named `.env` in the root folder of the project and enter your credentials à la `.env.example`:

```
VITE_API_BASE_URL=___________________________________
```

## API
API requests must use the following base URL paths:
* User Accounts: https://one00996193-comp3123-assignment1.onrender.com/api/v1/user
* Employee Management: https://one00996193-comp3123-assignment1.onrender.com/api/v1/emp/employees/
* System Health: https://one00996193-comp3123-assignment1.onrender.com/api/v1/health

## Authentication, Authorization & Security
The API enforces strict, stateless security to protect resources and manage user access control. To hit protected routes clients need to send their issued JWT back to the server inside a request header in bearer scheme format. Every route under the /api/v1/emp/employees path is protected by the authenticate.js middleware.

### Auth & Tokens
Passwords are hashed with `bcrypt` (10 salt rounds). Logins issue a 1-hour JWT stored in `localStorage`, automatically attached via Axios interceptors, with automatic logout on `401` responses.

### Ownership Verification
Every employee record links to a user ID; read, update, and delete routes verify ownership server-side to block cross-user access.

### Security
Password hashing, JWT, Helmet, rate limiting, input validation, CORS, file upload restrictions and environment variables.

Protected via `helmet` (with cross-origin resource policies for image loading), custom `cors` settings, `express-rate-limit` for rate limiting, `express-validator` for payload sanitization, and Multer file restrictions (2MB limit, restricted types `image/jpeg`, `image/png` and randomized filenames).

#### Trade-offs between storing a JWT in localStorage versus HttpOnly cookies:
The localStorage is vulnerable to Cross-Site Scripting. **ANY** JavaScript running on the page can read localStorage.getItem('token') and steal the user's session.

## Frontend Architecture
Routes, main components, state/session management and how Axios is configured.

### Routing
Handled via `react-router-dom` with public (`/login`, `/signup`) and protected (`/employees`, `/employees/add`, `/employees/:id`, `/employees/:id/edit`) route wrappers.

### Components & State
Uses `AuthContext` for session persistence, shared `EmployeeForm` for add/edit workflows, search inside `EmployeeList`, and custom Axios instances.

### File Structure

Here's the file structure of the project. Or you could, like, just look at the file tree here in GitHub I'm not sure why this is useful.

```
100996193_COMP3123_Assignment2
├── public/
│   ├── _redirects
│   └── favicon.svg
├── src/
│   ├── api/
│   │   ├── authApi.js
│   │   ├── axios.js
│   │   └── employeeApi.js
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── EmployeeForm.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── RouteGuards.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── pages/
│   │   ├── AddEmployee.jsx
│   │   ├── EditEmployee.jsx
│   │   ├── EmployeeDetails.jsx
│   │   ├── EmployeeList.jsx
│   │   ├── LogIn.jsx
│   │   ├── NotFound.jsx
│   │   └── SignUp.jsx
│   ├── styles/
│   │   ├── auth.css
│   │   ├── employees.css
│   │   ├── footer.css
│   │   ├── forms.css
│   │   ├── header.css
│   │   ├── reset.css
│   │   ├── style.css
│   │   └── typography.css
│   ├── utils/
│   │   └── utils.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── COMP3123.postman_collection.json
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Logging
Native file logger for the backend tracks HTTP methods, URLs, and validation events while stripping sensitive credentials.

## Health Check
Accessible at `/health` returning JSON status and uptime metrics.

<img width="318" height="123" alt="Screenshot 2026-12-07 at 2 58 00 AM" src="https://github.com/user-attachments/assets/c9672926-c5f7-49b8-adc8-334815664df8" />

## Known Limitations
* Render's free tier uses an ephemeral file system (resetting local `/uploads` on spin-down/redeploy) and experiences ~30–50 second cold starts after 15 minutes of inactivity. Which is totally fine though!
