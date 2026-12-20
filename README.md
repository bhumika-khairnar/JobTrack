# JobTrack – Job Application Management System

A MERN Stack based web application that helps users manage and track their job applications in one place.

## Project Overview

JobTrack is a Job Application Management System developed using MongoDB, Express.js, React.js, and Node.js.

It allows users to add, view, update, delete, search, and filter job applications through a simple and user-friendly dashboard.

## Features

- Add new job applications.
- View all saved applications.
- Update existing application details.
- Delete applications with confirmation.
- Search applications by company name or job role.
- Filter applications by application status.
- Dashboard statistics for total applications, interviews, offers, and rejected applications.
- Store application data in MongoDB.
- Responsive and user-friendly dashboard interface.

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
│   │   └── jobController.js
│   ├── middleware/
│   ├── models/
│   │   └── Job.js
│   ├── routes/
│   │   └── jobRoutes.js
│   ├── package.json
│   └── server.js
│
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get all applications |
| POST | `/api/jobs` | Add an application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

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
```

Replace the placeholder with your MongoDB connection string. Never upload the `.env` file to GitHub.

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

The REST APIs were tested using Thunder Client.

| Test | Method | Result |
|---|---|---|
| Create application | POST | Passed |
| Read applications | GET | Passed |
| Update application | PUT | Passed |
| Delete application | DELETE | Passed |
| Search functionality | Frontend | Passed |
| Status filtering | Frontend | Passed |
| Dashboard statistics | Frontend | Passed |
| MongoDB persistence | Frontend/Backend | Passed |

## Code0 and AI-Assisted Development

Code0 was used as an AI-assisted development tool during the project.

Document 3–5 actual Code0 activities here, including:

- Task or prompt given to Code0.
- Suggestions or assistance received.
- What was independently checked and tested.
- Final outcome.

Only include activities that were actually performed and verified.

## Screenshots

Add screenshots of the following sections:

- JobTrack Dashboard
- Add Application
- Application List
- Edit Application
- Search and Status Filter

## Future Enhancements

- User authentication and authorization.
- Interview scheduling and reminders.
- Application analytics and visual reports.
- Export application details to CSV or PDF.
- Deployment to a cloud platform.

## Author

Developed as a MERN Stack project to simplify job application tracking.
