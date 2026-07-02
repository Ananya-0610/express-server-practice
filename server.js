const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3004;

// ---------- MIDDLEWARE ----------

// 1. Built-in middleware: parses incoming JSON in req.body
app.use(express.json());

// 2. Third-party middleware: allows cross-origin requests
app.use(cors());

// 3. Custom middleware: logs every request
app.use((req, res, next) => {
  const time = new Date().toISOString();
  const ip = req.ip;
  console.log(`[${time}] ${req.method} ${req.originalUrl} - IP: ${ip}`);
  next();
});

// ---------- ROUTES ----------

// Homepage
app.get('/', (req, res) => {
  res.send('Welcome to the homepage!');
});

// Route param
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.send(`You requested user with ID: ${userId}`);
});

// Query params
app.get('/search', (req, res) => {
  const { name, age } = req.query;
  res.send(`Searching for name: ${name}, age: ${age}`);
});

// req.body (POST)
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  res.send(`Created user: ${name}, email: ${email}`);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});