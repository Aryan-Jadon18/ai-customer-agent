require('dotenv').config();

const express = require('express');

const app = express();

// Built-in middleware to parse JSON bodies
app.use(express.json());

// Routes
const chatRoutes = require('./routes/chatRoutes');
app.use('/api', chatRoutes);

// Health check route
app.get('/health', (req, res) => {
  res.send('OK');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});