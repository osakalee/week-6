// Things to consider, and questions u are expected to see:
// Express js and server basics questions u are expected to come across are:
// which package are used in handling routes and middleware: This is wheere the Expree.js package comes in

// what command initializes a new Node.js project: The command is 'npm init' or 'npm init -y' to skip the questionnaire, i would recommend using 'npm init -y' for quick setup.

// i beleive u all know how mongodb cluster looks like, incase u see questions related to it,the cluster is nothing new "mongodb+srv://student:student123@cluster0.hqvwdc1.mongodb.net/?appName=Cluster0"

// most people ask what does nodemon does: what is the function of Nodemon in development, in simple term u can "Auto-restarts the server when file changes in the directory are detected"

// what is dotenv used for: we can say "it loads environment variables from a .env file into process.env"


// Routing and Static Files
const express = require('express');
const path = require('path');
const app = express();
express.static(path.join(__dirname, 'public'));

// which method is used to serve static files in Express.js: The method is express.static()

// most of the common basic router function in express are: app.get(), app.post(), app.put(), app.delete(), app.use(), app.all(), app.route(), app.param()


// Routes in express are used to handle client page or API requests


// HTPP Methods and Status codes
// Common HTTP methods include GET, POST, PUT, DELETE, PATCH, and OPTIONS.

// so which http method is used to retrieve data from a server: The GET method is used to retrieve data from a server.

// which status code means "Resource created successfully": 200 means ok, 201 defines resource created successfully and 404 means server error

// which method updates an entire existing resources on the server: The PUT method is used to update an entire existing resource on the server and then the PATCH method is used to update a part of the existing resource on the server.

// Mongodb and Mongoose
// Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It provides a schema-based solution to model your application data.

// it connect and interact with Nodejs applications to MongoDB databases

// A Mongoose schema defines the structure of the documents within a collection, including field names, data types, and validation rules or in simple terms the structure of the database documents

// The structure that saves data in Mongodb using mongoose is called a Model, that is Model.save()

// which method is used to find documents in a Mongoose model: The find() method is used to find documents in a Mongoose model.


// Templating Engines - EJS
// EJS (Embedded JavaScript) is a simple templating language that lets you generate HTML markup with plain JavaScript.

// EJS allows you to embed JavaScript code within your HTML using special tags like <% %> for control flow and <%= %> for outputting values. or in simple terms to write html + javascript dynamic content

// EJS files typically have the .ejs file extension.
// and are stored in the "views" directory by default, that is views/

// EJS stands for Embedded JavaScript

// Backend API mostly return data in JSON format
// JSON stands for JavaScript Object Notation

