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
│   │   └── authMiddleware.js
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
git clone https://github.com/khairnarbhumika34-ship-it/JobTrack.git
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
| Login rate limiting | Passed |
| Password complexity validation | Passed |
| Email format validation | Passed |
| Generic server error handling(Registration and Login)| Passed |

## Code0 and AI-Assisted Development

Code0 was used as an AI-assisted development tool during the project.

The following section documents actual Code0 activities, prompts, suggestions, independent verification, and final outcomes.

Add 3–5 genuine activities performed using Code0. Only include tasks that were actually performed and verified.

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
