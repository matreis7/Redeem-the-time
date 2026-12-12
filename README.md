# RedeemTheTime

**Make Every Hour Count.**

RedeemTheTime is a personal time-management and productivity analytics web application developed for the Web Application Development module at the National College of Ireland.

The application provides a central dashboard where users can organise tasks, record time spent on activities, establish productivity goals and visualise their time usage. It uses a Node.js and Express backend, MongoDB for data persistence and Chart.js for data visualisation.

## Features

### Dashboard
- View a summary of daily time tracked.
- Monitor the number of completed tasks.
- View currently active goals.
- Analyse time spent on tasks through a productivity chart.

### Task Management
- Create tasks with titles, descriptions and due dates.
- View and edit existing tasks.
- Mark tasks as completed or pending.
- Delete tasks.

### Time Tracking
- Record time spent on individual tasks.
- Add notes to time entries.
- Edit and delete recorded entries.
- View recorded time through the dashboard.

### Goal Management
- Create productivity goals.
- Set target minutes and choose daily, weekly or monthly periods.
- Define start and end dates.
- Edit and delete goals.
- Monitor active goals on the dashboard.

### Data Management
- Store application data in MongoDB.
- Use Mongoose schemas to structure and validate data.
- Perform CRUD operations through Express routes.
- Communicate between the frontend and backend using the Fetch API.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Layout, styling and responsive design |
| JavaScript | Frontend functionality and interactions |
| Node.js | Server-side JavaScript runtime |
| Express.js | Backend framework and API routing |
| EJS | Dynamic page rendering |
| MongoDB | Persistent data storage |
| Mongoose | Database schemas, validation and operations |
| Fetch API | Communication between frontend and backend |
| Chart.js | Productivity data visualisation |

## Project Structure

```text
RedeemTheTime/
├── models/
│   ├── Category.js
│   ├── Goal.js
│   ├── Task.js
│   └── TimeEntry.js
│
├── routes/
│   ├── categoryRoutes.js
│   ├── goalRoutes.js
│   ├── taskRoutes.js
│   └── timeEntryRoutes.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── dashboard.js
│
├── views/
│   └── index.ejs
│
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### Requirements

Before running the application, make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/matreis7/Redeem-the-time.git
cd Redeem-the-time
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root directory:

```env
MONGO_URI=mongodb://127.0.0.1:27017/redeemthetime
PORT=3000
```

The application uses these environment variables to connect to the local MongoDB database and configure the server port.

**Important:** Do not upload your `.env` file to GitHub. It is excluded through `.gitignore`.

### 4. Start MongoDB

Make sure your local MongoDB Community Server service is running.

### 5. Run the application

For development:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

### 6. Open the application

Visit the following address in your browser:

```text
http://localhost:3000
```

## Database and Data Operations

The application uses MongoDB to persist tasks, time entries, goals and categories.

Mongoose models define the structure of the stored data and apply validation rules. Express routes handle requests to create, retrieve, update and delete records.

The frontend uses asynchronous Fetch API requests to communicate with these backend routes and refresh dashboard information.

## Academic Context

This project was developed as an individual continuous assessment for the Web Application Development module at the National College of Ireland.

**Repository:** https://github.com/matreis7/Rede