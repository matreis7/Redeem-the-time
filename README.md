
# RedeemTheTime

**Make Every Hour Count.**

RedeemTheTime is a personal time-management and productivity analytics web application developed as part of the Web Application Development module at the National College of Ireland.

The application aims to help users organise daily activities, manage tasks, track time and understand how they spend their time through interactive visualisations.

## Project Objectives

- Organise tasks and activities.
- Categorise daily activities.
- Record time spent on individual tasks.
- Set productivity goals.
- Analyse time usage through charts and statistics.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling |
| JavaScript | Client-side functionality |
| Node.js | Backend runtime |
| Express.js | Web server and routing |
| EJS | Dynamic page rendering |
| MongoDB | Database |
| Mongoose | Database modelling and operations |
| Fetch API | Client-server communication |
| Chart.js | Data visualisation |

## Planned Features

- Dashboard
- Task management (CRUD)
- Category management (CRUD)
- Time tracking
- Goal management
- Productivity analytics
- Interactive charts

## Project Structure

```text
RedeemTheTime/
├── models/
├── public/
├── views/
├── .env
├── .gitignore
├── app.js
├── package.json
└── README.md
```

## Installation and Setup

### Requirements

- Node.js
- npm
- MongoDB Community Server

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd RedeemTheTime
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://127.0.0.1:27017/redeemthetime
PORT=3000
```

### 4. Start MongoDB

Make sure your local MongoDB service is running.

### 5. Start the application

```bash
node app.js
```

Open your browser at:

http://localhost:3000

## Academic Context

Developed for the Web Application Development continuous assessment at the National College of Ireland - Dublin.



