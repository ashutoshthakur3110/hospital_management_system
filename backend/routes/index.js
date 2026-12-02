const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./auth.routes');

const router = express.Router();

router.use('/auth', authRoutes);

router.get('/health', (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'unavailable',
    database: databaseConnected ? 'connected' : 'disconnected',
  });
});

module.exports = router;