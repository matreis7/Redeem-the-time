require('dotenv').config(); // load environment variables from .env file

const mongoose = require('mongoose'); // import mongoose module
const express = require('express'); // import express module
const path = require('path'); // help manage file paths

const app = express(); // create express app instance

// creates express app
const PORT = process.env.PORT || 3000; // set port from environment variable or default to 3000

// configure EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// register middleware
// middleware is just a function that runs between the request and response 
app.use(express.urlencoded({ extended: true })); 

// creates a route to receive requests
app.get('/', (req, res) => {
    res.render('index'); // display the index.ejs file
}); 

app.use((req, res) => res.status(404).send('Page not found!')); // handle 404 errors

// start server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Error connecting to MongoDB:', err);
    });

