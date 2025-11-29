require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');



// express app initialization
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"))
app.set("view engine", "ejs");


// import routes
const studentRoutes = require('./routes/studentRoutes');
const authRoutes = require('./routes/authRoutes');

// Use routes
app.use('/api/students', studentRoutes);
app.use('/api/auth', authRoutes);

// Homepage EJS
app.get("/", (req, res) => {
    res.render("index");
})

// connect to mongodb
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log('Connected to MongoDB'))
.catch((err)=> console.log(err));

// listen for requests
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
})