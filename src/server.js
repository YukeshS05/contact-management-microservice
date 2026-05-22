const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const contactRoutes = require('./routes/contacts');

dotenv.config();

const app = express();

// ── Middleware ──────────────────────────────────────────
app.use(helmet());   // Security headers
app.use(cors());     // Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON bodies

// ── Health Check Route ──────────────────────────────────
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    service: 'Contact Management Microservice',
    timestamp: new Date().toISOString()
  });
});

// ── API Routes ──────────────────────────────────────────
app.use('/api/contacts', contactRoutes);

// ── 404 Handler ─────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ── Connect to MongoDB & Start Server ───────────────────
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/contactdb';

if (process.env.NODE_ENV !== 'test') {
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log('✅ Connected to MongoDB');
      app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
        console.log(`🏥 Health check: http://localhost:${PORT}/health`);
      });
    })
    .catch((err) => {
      console.error('❌ MongoDB connection error:', err.message);
      process.exit(1);
    });
}

module.exports = app;