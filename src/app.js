const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const mocksRouter = require('./routes/mocks.router');
const User = require('./models/user.model');
const Pet  = require('./models/pet.model');

const app = express();
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log('[REQ]', req.method, req.url);
  next();
});

// Conexión Mongo
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mocksdb';
mongoose.set('strictQuery', true);
mongoose.connect(MONGODB_URI)
  .then(() => console.log('[Mongo] conectado'))
  .catch(err => console.error('[Mongo] error:', err));

// Health check
app.get('/health', (_req, res) => res.json({ ok: true }));

// Base mocks
app.use('/api/mocks', mocksRouter);

// Verificación de inserciones
app.get('/api/users', async (_req, res) => {
  const docs = await User.find().limit(100).lean();
  res.json({ count: docs.length, payload: docs });
});

app.get('/api/pets', async (_req, res) => {
  const docs = await Pet.find().limit(100).lean();
  res.json({ count: docs.length, payload: docs });
});

module.exports = app;
