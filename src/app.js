const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
dotenv.config();

const mocksRouter = require('./routes/mocks.router');
const adoptionRouter = require('./routes/adoption.router');
const userRouter = require('./routes/user.router');
const User = require('./models/user.model');
const Pet = require('./models/pet.model');

const app = express();
app.use(express.json());

// Configuración de Swagger
app.use('/api/docs', 
  swaggerUi.serve, 
  swaggerUi.setup(swaggerSpec, {
    explorer: true,
    customSiteTitle: 'Adoptme API Docs',
  })
);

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

/**
 * @openapi
 * /health:
 *   get:
 *     tags:
 *       - Health Check
 *     summary: Verifica el estado del servidor
 *     responses:
 *       200:
 *         description: El servidor está en línea y funcionando correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 */
app.get('/health', (_req, res) => res.json({ ok: true }));

// Base mocks
app.use('/api/mocks', mocksRouter);

// Users
app.use('/api/users', userRouter);

// Adoptions
app.use('/api/adoptions', adoptionRouter);

/**
 * @openapi
 * /health:
 *   get:
 *     tags:
 *       - Health Check
 *     summary: Verifica el estado del servidor
 *     responses:
 *       200:
 *         description: El servidor está en línea y funcionando correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 */

/**
 * @openapi
 * /api/pets:
 *   get:
 *     tags:
 *       - Pets
 *     summary: Obtiene una lista de mascotas
 *     description: Retorna una lista de hasta 100 mascotas del sistema
 *     responses:
 *       200:
 *         description: Lista de mascotas obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                   description: Número total de mascotas devueltas
 *                 payload:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Pet'
 */
app.get('/api/pets', async (_req, res) => {
  const docs = await Pet.find().limit(100).lean();
  res.json({ count: docs.length, payload: docs });
});

module.exports = app;
