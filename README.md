# InternTrack – Internship Application Tracker

A full-stack MERN application that helps students manage and track their internship applications in one place.

InternTrack lets users record internship opportunities, monitor application progress, organize application details and view statistics through a centralized dashboard.

## Table of Contents

- [Problem Statement](#problem-statement)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Models](#database-models)
- [Manual Testing](#manual-testing)
- [Screenshots](#screenshots)
- [AI-Assisted Development – Code0](#ai-assisted-development--code0)
- [Known Limitations and Future Improvements](#known-limitations-and-future-improvements)
- [Author](#author)

## Problem Statement

Students often apply to multiple internships across different platforms. Keeping track of company details, application dates, job types and application statuses can become difficult.

InternTrack addresses this problem by providing a centralized platform where users can manage their internship applications and monitor their progress.

## Features

### Authentication
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected frontend routes and backend APIs
- User-specific application access

### Internship Management
- Add new internship applications
- View complete application details
- Edit existing application information
- Delete applications
- Store company, position, location, job type, application date and personal notes

### Dashboard
- View total applications
- Track applications by status
- View interview and offer rates
- Search applications
- Filter applications by status
- Sort applications by application date

### User Interface
- Separate login and registration pages
- Dashboard with application statistics
- Dedicated pages for adding, editing and viewing applications
- Sidebar navigation
- Logout confirmation

## Technology Stack

| Layer | Technologies |
|-------|--------------|
| Frontend | React.js, JavaScript, HTML, CSS |
| Build Tool | Vite |
| Routing | React Router |
| HTTP Client | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password Security | bcryptjs |
| Development Tools | VS Code, Git, GitHub, Thunder Client |

## Application Architecture

InternTrack follows a client-server architecture.

1. The React frontend handles the user interface and user interactions.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to their respective controllers.
4. Authentication middleware verifies JWT tokens before protected operations.
5. Controllers execute application logic and communicate with MongoDB through Mongoose models.
6. The backend returns JSON responses to the frontend.

### Request Flow

```
React Frontend
      |
      | HTTP Requests (Axios)
      v
Express.js API
      |
      v
Authentication Middleware
      |
      v
Route Controllers
      |
      v
Mongoose Models
      |
      v
MongoDB Atlas
      |
      v
JSON Response
      |
      v
React Frontend
```

## Project Structure

```
InternTrack/
│
├── Backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── internshipController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Internship.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── internshipRoutes.js
│   │
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AddInternship.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditInternship.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ViewInternship.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone [https://github.com/swarajkoyande06/internship-applicationtracker.git](https://github.com/swarajkoyande06/internship-application-tracker.git)
cd internship-applicationtracker
```

### 2. Backend setup

Navigate to the backend directory and install dependencies:

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Replace the placeholder values with your own configuration.

> **Important:** Never commit your `.env` file or expose database credentials and JWT secrets publicly.

### 3. Frontend setup

Open another terminal, navigate to the frontend directory and install dependencies:

```bash
cd Frontend
npm install
```

The frontend API configuration currently uses:

```
http://localhost:5000/api
```

Make sure the backend is running on port 5000.

## Running the Application

### Start the backend

From the `Backend` directory:

```bash
npm run dev
```

The backend will run at `http://localhost:5000`.

### Start the frontend

From the `Frontend` directory:

```bash
npm run dev
```

Vite will display the local development URL, usually `http://localhost:5173`. Open that URL in your browser to use InternTrack.

## API Endpoints

All internship endpoints require JWT authentication.

### Authentication APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/profile` | Access protected user profile endpoint |

### Internship APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/internships` | Create an internship application |
| GET | `/api/internships` | Retrieve the user's applications |
| GET | `/api/internships/stats` | Retrieve dashboard statistics |
| GET | `/api/internships/:id` | Retrieve a specific application |
| PUT | `/api/internships/:id` | Update an application |
| DELETE | `/api/internships/:id` | Delete an application |

### Authentication Header

For protected endpoints, send the JWT token in the request header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Database Models

### User Model

Stores user account information.

- `name`
- `email`
- `password` (hashed)
- `timestamps`

### Internship Model

Stores internship application information.

- `company`
- `position`
- `status` – Applied, Interview, Offer, Rejected
- `location`
- `jobType` – Remote, On-site, Hybrid
- `applicationDate`
- `notes`
- `user` – reference to the owning user
- `timestamps`

Each internship application is associated with its owner, ensuring users can access and manage only their own applications through the protected API operations.

## Manual Testing

The following workflows were manually tested during development:

- User registration and login
- Password hashing and authentication
- Access to protected routes
- Creating internship applications
- Retrieving internship applications
- Viewing individual application details
- Updating internship applications
- Deleting internship applications
- Dashboard statistics
- Search, filtering and sorting
- Handling invalid application status and job type values
- MongoDB Atlas connectivity

API endpoints were tested using Thunder Client. Automated tests are listed under [future improvements](#known-limitations-and-future-improvements).

## Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Registration Page
![Registration Page](screenshots/register.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### My Applications
![My Applications](screenshots/applications.png)

### Add Internship
![Add Internship](screenshots/addinternship.png)

### View Internship Details
![View Internship Details](screenshots/viewinternship.png)

### Edit Internship
![Edit Internship](screenshots/editinternship.png)

## AI-Assisted Development – Code0

**AI Development Tool:** Code0 (VS Code extension)

Code0 was used as an AI-assisted development tool during the development of InternTrack. The objective was to improve development efficiency while independently understanding, reviewing and verifying the generated or modified code.

### Code0 Development Activities

#### Activity 1 – Internship Application Date Handling
- **Task:** Investigate an issue where clearing the application date while editing an internship did not update the database.
- **How Code0 helped:** Identified that `EditInternship.jsx` omitted the `applicationDate` field when the input was blank.
- **Independent verification:** Reviewed the edit form's submission logic and the corresponding backend update behavior.
- **Outcome:** Identified the cause of the date-clearing issue.

#### Activity 2 – JWT Session Expiration Handling
- **Task:** Investigate authentication behavior when a JWT token expires.
- **How Code0 helped:** Identified that authentication was verified only once during application initialization, potentially allowing expired sessions to remain on protected frontend pages.
- **Independent verification:** Reviewed the authentication context, token verification flow and protected route implementation.
- **Outcome:** Identified a missing expired-session handling mechanism.

#### Activity 3 – Application Date Display Consistency
- **Task:** Investigate inconsistent application date display across different time zones.
- **How Code0 helped:** Identified that UTC date values were formatted using local browser time, potentially displaying the previous calendar day in western time zones.
- **Independent verification:** Reviewed date formatting logic in the dashboard and internship details page.
- **Outcome:** Identified a timezone-related date display issue.

### My Experience with AI-Assisted Development

This was my first experience using Code0. Due to limited development time, I could not explore all of its features in depth. However, I found it particularly useful for debugging and understanding existing code. It helped me identify potential issues, understand why certain problems occurred and explore possible solutions. Overall, Code0 became a valuable development assistant, especially when troubleshooting and improving my understanding of the codebase. I look forward to exploring more of its capabilities in future projects.

## Known Limitations and Future Improvements

InternTrack currently focuses on the essential functionality required to manage and track internship applications. While the core workflows are implemented, several areas can be improved in future iterations:

- **Pagination:** Introduce pagination to handle larger application lists efficiently.
- **Quick Status Updates:** Allow users to update an application's status directly from its dashboard card without opening the edit page.
- **Enhanced Input Validation:** Add more comprehensive frontend and backend validation to handle invalid or incomplete data.
- **Responsive Design:** Further improve the user interface across different screen sizes and mobile devices.
- **Environment-Based API Configuration:** Use environment variables to configure the frontend API URL for different development and deployment environments.
- **Automated Testing:** Introduce automated backend API tests and frontend component and workflow tests to improve reliability.

These improvements are not part of the current implementation and are documented as possible future enhancements.

## Author

**Swaraj Koyande**
GitHub: [swarajkoyande06](https://github.com/swarajkoyande06)

Built as a practical MERN stack project to demonstrate full-stack application development, API integration, database management, authentication, debugging and maintainable project structure.
