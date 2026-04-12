require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { ensureStoresTable } = require('./models/dbModels');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const chatRoutes = require('./routes/chatRoutes');
const authRoutes = require('./routes/authRoutes');

app.use('/api', chatRoutes);
app.use('/auth', authRoutes);

app.get('/health', (req, res) => {
  res.send('OK');
});

const PORT = process.env.PORT || 3000;

// Ensure DB tables exist before accepting traffic
ensureStoresTable()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize DB:', err.message);
    process.exit(1);
  });