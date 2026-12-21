# JobTrack – Job Application Management System

A MERN Stack based web application that helps users manage, organize, and track their job applications in one place.

## Project Overview

JobTrack is a Job Application Management System developed using MongoDB, Express.js, React.js, and Node.js.

The application provides a centralized dashboard where users can register, login, and manage their job applications. Each authenticated user can independently add, view, update, delete, search, and filter their applications.

JobTrack uses JWT-based authentication and user-specific data access to keep application records separated between different users.

## Features

### User Authentication
- User registration with name, email, and password.
- Secure login using email and password.
- Password hashing using bcrypt.
- JWT-based authentication.
- Logout functionality.
- Protected job application routes.

### Job Application Management
- Add new job applications.
- View saved applications.
- Update existing application details.
- Delete applications.
- Search applications by company name or job role.
- Filter applications by application status.

### Dashboard
- Total application statistics.
- Interview statistics.
- Offer statistics.
- Rejected application statistics.
- User-specific application dashboard.

### Data Management
- Store application data in MongoDB.
- Maintain separate application records for each user.
- Preserve application data after logout and login.
- Backend validation for company name, job position, application type, and status.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- REST API

### Development Tools
- Visual Studio Code
- Thunder Client
- Git and GitHub
- Code0

## Project Architecture

```text
JobTrack/
│
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── jobController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── rateLimiter.js
│   ├── models/
│   │   ├── User.js
│   │   └── Job.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── jobRoutes.js
│   ├── package.json
│   └── server.js
│
└── README.md
```

## REST API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Job Application APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get logged-in user's applications |
| POST | `/api/jobs` | Add a new application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

Job application routes require a valid JWT Bearer token.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/bhumika-khairnar/JobTrack.git
cd JobTrack
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal from the project root:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder.

Add the following:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Replace the placeholders with your own configuration values.

**Important:** Never upload your `.env` file or expose database credentials and JWT secrets on GitHub.

### 5. Run the backend

From the `server` folder:

```bash
npm run dev
```

### 6. Run the frontend

From the `client` folder, in another terminal:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173

## Testing

The application was tested through frontend workflows and REST API testing.

| Test Case | Result |
|---|---|
| User Registration | Passed |
| User Login and Logout | Passed |
| Add Application | Passed |
| View Applications | Passed |
| Edit Application | Passed |
| Delete Application | Passed |
| Company Name Validation | Passed |
| Job Position Validation | Passed |
| Search Functionality | Passed |
| Status Filtering | Passed |
| Dashboard Statistics | Passed |
| User-wise Data Separation | Passed |
| Data Persistence after Login | Passed |
| Authentication Rate Limiting | Passed |
| Password complexity validation | Passed |
| Email format validation | Passed |
| Generic Server Error Handling(Registration and Login)| Passed |

## CodeZero AI Development Experience

CodeZero AI IDE was used as an AI-assisted development tool during the development and security improvement of JobTrack. Its suggestions were reviewed, verified against the source code, and implemented where appropriate.

### Activity 1: Code Review

- **Task:** Reviewed the JobTrack backend code to identify potential security and code-quality issues.
- **Prompt summary:** Asked CodeZero to review the project and identify possible security vulnerabilities and improvement areas.
- **AI assistance:** CodeZero identified concerns related to authentication security, input validation, error handling, CORS configuration, and request handling.
- **Independent verification:** Reviewed the suggested findings against the actual backend source code.
- **Outcome:** Identified areas requiring security improvements.

### Activity 2: Security Findings Verification

- **Task:** Verified the security findings reported by CodeZero.
- **Prompt summary:** Asked CodeZero to verify the identified issues against the existing source code.
- **AI assistance:** CodeZero helped classify findings as confirmed, already handled, or requiring further investigation.
- **Independent verification:** Checked the relevant authentication controllers, routes, middleware, and models.
- **Outcome:** Confirmed security improvements that needed implementation and identified issues that were already handled.

### Activity 3: Authentication Security Improvements

- **Task:** Improved authentication security in the JobTrack backend.
- **Prompt summary:** Asked CodeZero for an implementation plan to improve authentication security.
- **AI assistance:** CodeZero recommended authentication rate limiting, password complexity validation, email format validation, and safer error handling.
- **Implementation:** Implemented rate limiting on registration and login routes, password complexity validation, email format validation, and generic server error responses.
- **Independent verification:** Tested registration, login, invalid credentials, password validation, email validation, and rate limiting.
- **Outcome:** The authentication security improvements were implemented and tested successfully.

### Conclusion

CodeZero helped identify potential issues and provided guidance during security improvements. All suggested changes were reviewed before implementation and tested independently. The final implementation decisions and testing were carried out as part of the project development process.

## Screenshots

### 1. Login Page
![Login Page](client/public/screenshots/login.png)

### 2. User Registration Page
![Registration Page](client/public/screenshots/register.png)

### 3. JobTrack Dashboard
![Dashboard](client/public/screenshots/dashboard-full.png)

### 4. Add Job Application
![Add Application](client/public/screenshots/add-application-form.png)

### 5. Edit Company Name
![Edit Company Name](client/public/screenshots/edit-company-name.png)

### 6. Edit Job Title
![Edit Job Title](client/public/screenshots/edit-job-title.png)

### 7. Search and Status Filter
![Search and Filter](client/public/screenshots/search-filter-full.png)

### 8. User-specific Dashboard
![User-specific Dashboard](client/public/screenshots/user-specific-dashboard.png)

## Future Enhancements

- Interview scheduling and reminders.
- Application analytics and visual reports.
- Export application details to CSV or PDF.
- Email notifications for application updates.
- Deployment to a cloud platform.

## Author

Developed as a MERN Stack project to simplify job application tracking.
