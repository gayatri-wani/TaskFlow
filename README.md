# TaskFlow – Project & Task Management System

TaskFlow is a MERN stack web application that helps users organize projects, manage tasks, track progress, and monitor their productivity through a dashboard.

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication using HTTP-only cookies.
- Protected routes.
- Logout functionality.

### Project Management
- Create projects.
- View all personal projects.
- Edit project details.
- Delete projects.
- Search projects.

### Task Management
- Create tasks under projects.
- Edit and delete tasks.
- Set task status: To Do, In Progress, Completed.
- Set priority: Low, Medium, High.
- Add task descriptions and due dates.
- Search tasks.
- Filter tasks by status and priority.

### Dashboard
- Total projects.
- Total tasks.
- Tasks in progress.
- Completed tasks.
- High-priority and overdue task counts.
- Recent projects and tasks.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API communication | Axios |
| Testing | Postman |
| Version control | Git, GitHub |

## Project Structure

```text
TaskFlow/
├── client/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── App.jsx
│       └── main.jsx
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── validators/
│       ├── app.js
│       └── server.js
├── .env.example
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or MongoDB server
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory with these variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Start the backend

```bash
npm run dev
```

### 4. Configure the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the frontend at:

http://localhost:5173

## API Endpoints

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/me | Current user |

### Projects

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/projects | Create project |
| GET | /api/projects | Get projects |
| GET | /api/projects/:id | Get project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |

### Tasks

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get tasks |
| GET | /api/tasks/:id | Get task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

### Dashboard

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/dashboard/stats | Dashboard statistics |

## Security

- Passwords are hashed before storage.
- Authentication uses JWT.
- Authentication cookies are HTTP-only.
- Protected API routes require authentication.
- Project and task operations are scoped to the authenticated user.

## Testing

API endpoints were tested using Postman. The application was tested for registration, login, logout, project management, task management, dashboard statistics, and protected route access.

## Screenshots

Add screenshots of:
1. Registration and login.
2. Dashboard.
3. Projects page.
4. Tasks page.
5. Task creation and filtering.

## AI-Assisted Development

GitHub Copilot CLI and the Code0 VS Code extension were used as development assistance tools. AI-generated suggestions were reviewed, integrated, and tested during development.

Document actual Code0 prompts, outputs, and verification activities separately in the assessment submission.

## Future Improvements

- Team collaboration and project sharing.
- Task comments and attachments.
- Notifications and reminders.
- Advanced analytics.
- Deployment and cloud hosting.

---

**TaskFlow – Plan. Organize. Accomplish.**