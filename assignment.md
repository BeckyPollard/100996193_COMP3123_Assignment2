# Part I: Backend (Assignment 1, updated)

#### 4. Starting Point

Refer to [Assignment 1](https://priteshs-organization.gitbook.io/assignment-1/) for the full backend specification. **All Assignment 1 requirements still apply** unless this section changes them. You must update your backend whenever the frontend needs it.

#### 4.1 Required API Endpoints

Use the same base paths as Assignment 1:

```
/api/v1/user
/api/v1/emp
```

**User APIs**

| # | Method | Endpoint              | Status | Purpose             |
| - | ------ | --------------------- | ------ | ------------------- |
| 1 | POST   | `/api/v1/user/signup` | 201    | Register a new user |
| 2 | POST   | `/api/v1/user/login`  | 200    | Authenticate a user |

Login supports username + password **or** email + password. A successful login returns a JWT.

**Employee APIs**

| # | Method | Endpoint                        | Status | Purpose                                                       |
| - | ------ | ------------------------------- | ------ | ------------------------------------------------------------- |
| 3 | GET    | `/api/v1/emp/employees`         | 200    | Get employees owned by the authenticated user                 |
| 4 | POST   | `/api/v1/emp/employees`         | 201    | Create an employee (supports profile picture upload)          |
| 5 | GET    | `/api/v1/emp/employees/{eid}`   | 200    | Get one employee owned by the authenticated user              |
| 6 | PUT    | `/api/v1/emp/employees/{eid}`   | 200    | Update an employee (supports profile picture upload)          |
| 7 | DELETE | `/api/v1/emp/employees?eid=xxx` | 204    | Delete an employee owned by the authenticated user            |
| 8 | GET    | `/api/v1/emp/employees/search`  | 200    | **NEW** Search the user's employees by department or position |

Use the **exact** success status codes in the table.

> **Note:** The previous Assignment 2 text listed `DELETE /employees/:id`. Use the Assignment 1 form above (`DELETE /api/v1/emp/employees?eid=xxx`) so the same backend works for both assignments.

#### <mark style="color:purple;">4.2 New Backend Requirement: Search API</mark>

Add a search endpoint:

```
GET /api/v1/emp/employees/search?department=Engineering&position=Developer
```

Requirements:

* Accept `department`, `position`, or both as query parameters.
* Return **only employees owned by the authenticated user**. Search must not leak other users' employees.
* Matching should be case-insensitive. Partial matching is allowed.
* Escape or sanitize user-supplied search text before using it in a regular expression query.
* Validate the query parameters.
* Return an empty array (200) when nothing matches.
* Define the route **before** `/employees/{eid}` so `search` is not treated as an employee ID.

#### <mark style="color:purple;">4.3 New Backend Requirement: Profile Picture Upload</mark>

Update the Employee model and APIs to support a profile picture.

Add a field such as:

json

```json
{
  "profile_picture": "String"   // path or URL of the stored image
}
```

Requirements:

* **POST** and **PUT** employee endpoints accept `multipart/form-data` with an image file (for example field name `profile_picture`) plus the normal employee fields.
* **GET** employee endpoints (list, single, search) return the picture path or URL so the frontend can display it.
* Allow only image types (for example JPEG, PNG, WebP). Reject everything else with `400`.
* Enforce a maximum file size (for example 2 MB). Reject larger files with an appropriate error.
* Generate safe, unique file names. Never trust the original file name.
* Serve uploaded files with `express.static` or store them in cloud storage. (e.g. [cloudinary.com](https://cloudinary.com) or[ Google Firestore](https://firebase.google.com/docs/firestore) or any cloud platform)
* Ownership rules still apply: a user cannot upload or replace a picture for another user's employee.
* When an employee is deleted, remove the stored image file where practical.
* Do not store raw image bytes in MongoDB unless you can justify it.
* Uploaded files must not allow path traversal or executable uploads.

#### <mark style="color:purple;">4.4 New Backend Requirement: CORS and Security Compatibility</mark>

* Configure CORS to allow your **frontend origin only** (use an environment variable such as `CORS_ORIGIN`). Do not use a wildcard in the final submission.
* Allow the `Authorization` header and required methods.
* Make sure **Helmet** does not block images served from `/uploads` in the browser (review the cross-origin resource policy setting).
* Rate limiting must still protect `POST /api/v1/user/login` and `POST /api/v1/user/signup`. Your frontend must handle `429 Too Many Requests` gracefully.
* Logging must still avoid passwords, JWT secrets and full tokens.
* Keep the `GET /health` endpoint. Use it for the Docker health check or cloud platform health check where possible.

#### 4.5 Backend Items Carried Over from Assignment 1

Unchanged and still graded:

* Password hashing, JWT with `Authorization: Bearer <jwt>`
* Authentication middleware and per-user ownership enforced server-side (never trust a client-supplied user ID)
* Input validation on all user-controlled data
* Centralized JSON error handling with appropriate status codes (`200, 201, 204, 400, 401, 403, 404, 409, 429, 500`)
* Environment variables for secrets, with `.env.example` and no committed `.env`
* Local log collection

***


# Part II: Frontend with ReactJS

#### 5. Application Setup

* Initialize a React app inside the `frontend/` folder. `create-react-app` is acceptable; Vite is also acceptable if you document it in the README.
* Keep API calls in a separate module (for example `src/api/`) that uses a shared Axios instance with a `baseURL` from an environment variable.
* Do not hard-code secrets in the frontend. Remember that all frontend environment variables are visible to the browser.

#### 6. Routing and Navigation

Use `react-router-dom` to implement at least these screens:

| Route                 | Screen                      | Access        |
| --------------------- | --------------------------- | ------------- |
| `/login`              | Login                       | Public        |
| `/signup`             | Signup                      | Public        |
| `/employees`          | Employee list (with search) | Authenticated |
| `/employees/add`      | Add employee                | Authenticated |
| `/employees/:id`      | View employee details       | Authenticated |
| `/employees/:id/edit` | Update employee             | Authenticated |

Requirements:

* Implement **protected routes**. An unauthenticated user visiting a protected route is redirected to `/login`.
* An authenticated user visiting `/login` or `/signup` may be redirected to `/employees`.
* Provide a catch-all route for unknown URLs (a Not Found page).
* The details view may be a separate screen or a modal.

#### 7. Login and Signup Screens

* Implement login and signup screens using **controlled components**.
* Login accepts username or email, plus password.
* Perform client-side validation: required fields, email format, and password rules matching the backend.
* Display backend validation and error messages clearly (invalid credentials, user already exists, rate limit exceeded, and so on).
* Disable the submit button while a request is in progress.
* Client-side validation improves usability only. **The backend remains the source of truth.**

#### 8. Session Management

* After a successful login, store the JWT using `localStorage`, the **Context API**, or **Redux**.&#x20;

```javascript
localStorage.setItem('token', response.data.token);
```

* Attach the token to protected requests with an Axios request interceptor:

```
Authorization: Bearer <jwt>
```

* If the backend returns `401` (missing, invalid or expired token), clear the session and redirect to the login page.
* The session must survive a page refresh.
* Never log the token to the console in the final submission.

> Be prepared to explain the security trade-offs of storing a JWT in `localStorage`.

> <mark style="color:$danger;">**HTTP-only Cookies:**</mark> Have your backend issue the JWT inside a secure, `httpOnly`, `SameSite` cookie. This makes it completely invisible to JavaScript (protecting it from XSS).

#### 9. Employee Management

After login, navigate the user to the **Employee List** screen.

* **Employee List:** display the authenticated user's employees in a table, including the profile picture thumbnail, name, position, department and actions.
* **Add Employee:** a form to create an employee, including profile picture upload.
* **View Details:** a screen or modal showing all employee details, including the profile picture.
* **Update Employee:** a form pre-filled with existing data, with the option to replace the picture.
* **Delete Employee:** a delete button with a confirmation step before the request is sent.
* Use `multipart/form-data` (`FormData`) for add and update when a picture is included.
* Show a loading state, an empty state ("no employees yet") and an error state.
* Format dates and salaries in a user-friendly way.

The frontend only ever shows what the backend returns, so employees belonging to other users must never appear.

#### 10. Search and File Upload

**10.1 Search**

* Add search controls on the Employee List screen for **department** and/or **position**.
* Call the backend search API (section 4.2). Do **not** filter the full list only in the browser.
* Display results in the same table format.
* Provide a way to clear the search and return to the full list.
* Consider debouncing input so the app does not send a request on every keystroke.

**10.2 Profile Picture Upload**

* Allow the user to choose an image when adding or editing an employee.
* Show a **preview** of the selected image before submitting.
* Validate file type and size on the client, and handle backend rejection messages.
* Display the stored profile picture in the employee list and the details screen.
* Show a placeholder image when an employee has no picture.

#### 11. User Experience

* Professional, consistent UI/UX using Material-UI, Bootstrap, Tailwind, or custom CSS.
* Responsive layout that works on desktop and mobile widths.
* Clear navigation, including a navigation bar that changes depending on whether the user is logged in.
* Accessible forms: labels, error messages and keyboard navigation.
* User feedback for success and failure (for example toast or inline messages).

#### 12. Logout and Redirect

* Provide a **Logout** button that clears the session (token and any user state) and redirects to the login page.
* After logout, protected pages must not be reachable using the browser back button without logging in again.


# Part III: Docker or Cloud Deployment (choose one)

#### 13A. Docker Option

Create a `docker-compose.yml` that orchestrates **four services**:

* `mongo` (MongoDB, with a named volume for data)
* `mongo-express` (MongoDB UI viewer)
* `backend` (its own Dockerfile)
* `frontend` (its own Dockerfile)

**Requirements:**

* One command starts everything: `docker compose up --build`.
* The backend reads `MONGODB_URI`, `JWT_SECRET`, `PORT` and `CORS_ORIGIN` from environment variables. Do not hard-code secrets in `docker-compose.yml` or Dockerfiles. Use an env file that is not committed, and provide `.env.example`.
* The backend connects to MongoDB using the **Compose service name** (for example `mongodb://mongo:27017/comp3123_assignment2`), not `localhost`.
* Persist uploaded profile pictures with a volume, or explain why they are not persisted.
* Include a health check for at least the backend, using `/health`.
* Do not expose MongoDB to the host unless you document why.
* Follow the [Docker reference](https://medium.com/@samankumarasiri/how-to-dockerize-a-mern-stack-application-with-docker-compose-fe517ede5984).

#### 13B. Cloud Deployment Option

Deploy the backend and frontend to a cloud platform (for example Render, Vercel or Heroku), using a cloud MongoDB such as MongoDB Atlas.

Requirements:

* Provide the live URLs for both frontend and backend.
* Configure environment variables in the platform settings. Do not commit secrets.
* Set `CORS_ORIGIN` to the deployed frontend URL.
* Document how uploaded pictures are stored. Some platforms use ephemeral disks, so explain your approach.
* Include screenshots of the deployed app working.

The structure shown in the image is a project setup using Docker with separate folders for the front end and back end, along with a `docker-compose.yml` file at the root to manage container orchestration. Here’s a summary of the setup for each component:

* **Root Directory (**<mark style="color:purple;">**`studentID_comp3123_assignment/`**</mark>**)**:
  * **`docker-compose.yml`**: The main Docker Compose file is used to define and manage services for both the frontend and backend applications, as well as any other services (like MongoDB) required by the app.
* **Frontend (`frontend/`)**:
  * **`Dockerfile`**: Contains instructions to build a Docker image for the frontend React application.
  * **`package.json`**: Manages dependencies for the React front end.
  * **`src/`**: The source code folder for the React frontend application.
  * **`public/`**: The public directory for static assets in the React app.
* **Backend (`backend/`)**:
  * **`Dockerfile`**: Contains instructions to build a Docker image for the backend Node.js application.
  * **`package.json`**: Manages dependencies for the Node.js backend.
  * **`src/`**: The source code folder for the backend application, including Express routes, controllers, and database models.

***

#### Example `docker-compose.yml` Setup

This file can orchestrate the frontend, backend, and MongoDB containers:

```yaml
version: '3'
services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - '3000:3000'
    depends_on:
      - backend
    environment:
      - REACT_APP_BACKEND_URL=http://backend:5000

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - '5000:5000'
    depends_on:
      - mongodb
    environment:
      - MONGO_URI=mongodb://mongodb:27017/mydatabase

  mongodb:
    image: mongo
    ports:
      - '27017:27017'
    volumes:
      - mongo-data:/data/db
  
  mongo-express:
    image: mongo-express:latest
    ports:
      - '8081:8081'
    environment:
      - ME_CONFIG_MONGODB_SERVER=mongodb
    depends_on:
      - mongodb

volumes:
  mongo-data:
```

#### Dockerfiles Overview

1. **Frontend Dockerfile (`frontend/Dockerfile`)**:

   ```dockerfile
   FROM node:14
   WORKDIR /app
   COPY package.json ./
   RUN npm install
   COPY . .
   CMD ["npm", "start"]
   ```
2. **Backend Dockerfile (`backend/Dockerfile`)**:

   ```dockerfile
   FROM node:14
   WORKDIR /app
   COPY package.json ./
   RUN npm install
   COPY . .
   CMD ["node", "src/index.js"]
   ```

With this structure, running `docker-compose up` in the **studentID\_comp3123\_assignment** directory will start all services, making it easier to manage and deploy the entire stack.



# Error Handling, Testing and GitHub/Readme Requirements

### 14. Error Handling in the Frontend

Handle and display user-friendly messages for at least:

* Invalid login credentials (401)
* User already exists (409)
* Validation errors (400)
* Expired or invalid session (401): redirect to login
* Employee not found or belonging to another user (403 / 404)
* Too many requests (429)
* Network failure or server unavailable
* Invalid file type or file too large for the profile picture

The app must not crash on failed requests. Do not display raw stack traces or technical error objects to the user.

***

### 15. Testing Requirements

* Test the backend with **Postman** (or similar). Export and submit the **updated Postman collection**, including the new search API and picture upload.
* Test the full application through the React UI.
* Include **both** successful and failure scenarios.

**Required Two-User Security Scenario (carried over from Assignment 1)**

Create at least two users, **User A** and **User B**, and create employees for each. Show through the **frontend UI**:

* User A sees only User A's employees.
* User A's search results contain only User A's employees.
* User A cannot open, edit or delete User B's employee, even by typing a URL such as `/employees/<B's id>`.
* Repeat the check for User B.

Also demonstrate:

* Protected routes redirect when logged out
* Expired or invalid token handling
* Rate-limit (429) message in the UI
* Profile picture upload: success, wrong file type, file too large

***

### 16. GitHub Requirements

Your repository must contain:

```
Source code (frontend and backend)
README.md
.env.example (backend and frontend as needed)
.gitignore
docker-compose.yml and Dockerfiles (Docker option)
Postman collection
```

Do **not** commit:

```
node_modules/
.env
Passwords
JWT secrets
Database credentials
Uploaded user files (use .gitignore; include a .gitkeep if needed)
```

Your commit history should show regular development.

***

### 17. README Requirements

Your README must explain:

**Project**

* Application purpose, technologies used, architecture and project structure
* A short diagram or description of how frontend, backend and MongoDB communicate

**Installation and Running**

1. Clone the repository
2. Configure environment variables (backend and frontend)
3. Run with Docker Compose (`docker compose up --build`) **or** run locally without Docker
4. Open the application URL
5. Run the API tests

*(If you deployed to the cloud, include the live URLs.)*

**Configuration**

Document every environment variable without exposing real secrets.

**API**

Document all endpoints, including the new **search** and **picture upload** behavior.

**Authentication and Authorization**

* How signup, login and JWT work
* How the frontend stores and sends the token
* How the app ensures a user can only access their own employees

**Security**

Password hashing, JWT, Helmet, rate limiting, input validation, CORS, file upload restrictions and environment variables.

**Frontend**

Routes, main components, state/session management and how Axios is configured.

**Logging and Health Check**

Where logs are stored, what is logged, what is excluded, and the health-check URL and response.

**Known Limitations**

Anything incomplete or not working.
