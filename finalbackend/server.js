const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());


const SECRET_KEY = 'wmdd-4950-cloud-security-final-2025';

//Add a function to validate the JWT token using the specified SECRET_KEY, and apply it to protect the /private endpoint.


app.get('/private', (req, res) => {
  return  res.status(200).json({ message: "Welcome! You are accessing private data"});
});

app.get('/public', (req, res) => {
   return res.status(200).json({ message: "Welcome! Everyone is authorized for this endpoint" });
});

app.get('', (req, res) => {
   return res.status(404).json({ message: "Resource Not Found" });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(err.status || 500).json({
        success: false,
        message: err.message,
        details: err.details || null
    });
});

app.listen(4050, () => console.log('Server running on port 4050 - http://localhost:4050'));
