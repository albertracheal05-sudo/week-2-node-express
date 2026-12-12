require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. JSON Parsing Middleware
app.use(express.json());

// Bonus: Custom Middleware to log incoming requests
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next(); // Moves to the next route/middleware
});

// 2. GET / -> "my week 2 API"
app.get('/', (req, res) => {
  res.send('my week 2 API');
});

// Serve static HTML files from the 'public' folder (accessible at /index.html)
app.use(express.static(path.join(__dirname, 'public')));

// 3. POST /user -> Accepts { name, email }, responds "Hello, (Name);"
app.post('/user', (req, res) => {
  const { name, email } = req.body;

  // Error handling: 400 for missing data
  if (!name || !email) {
    return res.status(400).json({ 
      error: 'Bad Request: Both name and email are required.' 
    });
  }

  res.send(`Hello, ${name};`);
});

// 4. GET /user/:id -> "user [id] profile"
app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  res.send(`user ${userId} profile`);
});

// Global Error Handler for malformed JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON format' });
  }
  next();
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
