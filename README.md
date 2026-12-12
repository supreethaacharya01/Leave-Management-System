# Leave Management System

## 1. Project Overview

The Leave Management System is a web application developed to manage employee leave requests. Employees can log in, apply for leave, view their leave history, and check their leave balance. Administrators can view leave applications and approve or reject requests.

## 2. Features

### Employee
- Employee login
- Apply for leave
- View leave history
- Check leave balance
- View leave application status

### Admin
- Admin login
- Admin dashboard
- View all employee leave applications
- Approve leave requests
- Reject leave requests
- View leave statistics

## 3. Technology Stack

**Frontend**
- React.js
- Material UI
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- MongoDB Atlas
- Mongoose

**Authentication**
- JSON Web Token (JWT)
- bcryptjs

## 4. Project Architecture

The application follows a client-server architecture.

- Frontend: Handles the user interface and user interactions.
- Backend: Handles API requests, authentication, and business logic.
- Database: Stores employee details and leave applications.

Project structure:

```text
Leave Management/
├── backend/
│   ├── Controller/
│   ├── Model/
│   ├── Routes/
│   ├── Middleware/
│   ├── db.js
│   ├── index.js
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── Admin/
│   │   ├── Employee/
│   │   └── components/
│   └── package.json
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account
- Git

### Clone the repository

```bash
git clone https://github.com/supreethaacharya01/Leave-Management-System.git
cd Leave-Management-System
```

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=7002
URI=your_mongodb_connection_string
SECRET_KEY=your_jwt_secret_key
```

Start the backend:

```bash
node index.js
```

Backend local URL: `https://leave-management-backend-44ja.onrender.com`

### Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm start
```

Frontend local URL: `http://localhost:3000`

## 6. API Details

Base URL: `https://leave-management-backend-44ja.onrender.com`

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/user/Login | User login |
| POST | /api/leave/Apply | Apply for leave |
| GET | /api/leave/History | View leave history |
| GET | /api/leave/Balance | View leave balance |
| GET | /api/leave/All | View all leave applications (Admin) |
| PUT | /api/leave/UpdateStatus/:leaveId | Approve or reject leave (Admin) |
| GET | /api/leave/Dashboard | Get admin dashboard statistics |

Protected leave APIs require the `auth-token` request header.

## 7. Environment Variables

The backend uses the following environment variables:

| Variable | Description |
|---|---|
| PORT | Backend server port |
| URI | MongoDB connection string |
| SECRET_KEY | Secret key used for JWT authentication |

Do not upload `.env` files or expose database credentials and secret keys on GitHub.

## 8. Deployment Details

**GitHub Repository:**  
https://github.com/supreethaacharya01/Leave-Management-System

**Frontend Live URL:** To be added after deployment.

**Backend Live URL:** To be added after deployment.

**Database:** MongoDB Atlas.

The application will be deployed using remote hosting services. Deployment URLs and environment configuration will be updated after successful deployment.

## 9. Future Improvements

- Email notifications for leave status updates.
- Different leave policies for departments.
- Improved dashboard reports.
- Password reset functionality.

## 10. Author

Developed as a Full Stack Development technical assessment project.