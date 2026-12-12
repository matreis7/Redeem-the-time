// APPLICATION SET UP
require('dotenv').config();                // load environment variables from .env file

const mongoose = require('mongoose');      // import mongoose module
const express = require('express');        // import express module
const path = require('path');              // help manage file paths

const app = express();                     // create express app instance
const PORT = process.env.PORT || 3000;     // set port from environment variable or default to 3000

// CONFIGURATION & REQUESTS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));  // set the views directory for EJS templates

app.use(express.urlencoded({extended: true})); // middleware to parse URL-encoded bodies (form submissions)
app.use(express.json()); // middleware to parse JSON bodies (API requests)
app.use(express.static(path.join(__dirname, 'public'))); // tells express to makes files inside 'public'

// ROUSTES & DATABASE CONNECTION
app.get('/', (req, res) => {
    res.render('index');        // display the index.ejs file
}); 

app.use('/categories', require('./routes/categoryRoutes'));        // use category routes for /categories endpoint
app.use('/tasks', require('./routes/taskRoutes'));                 // use category routes for /tasks endpoint
app.use('/time-entries', require('./routes/timeEntryRoutes'));     // 
app.use('/goals', require('./routes/goalRoutes'));     // 
app.use((req, res) => res.status(404).send('Page not found!'));    // handle 404 errors

mongoose.connect(process.env.MONGO_URI)     // start connection to MongoDB using the URI from environment variables
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => { 
            console.log(`Server is running on port ${PORT}`); 
        });
    })
    .catch(error => {
        console.error('Error connecting to MongoDB:', error);
    });

