const { Router } = require('express');
const User = require('../models/user.model');
const Pet = require('../models/pet.model');
const { generateMockUsers, generateMockPets } = require('../utils/mocking');

const router = Router();

/** GET /api/mocks/mockingusers?count=50
 *  Genera usuarios mock (NO inserta), devuelve array tipo Mongo.
 */
router.get('/mockingusers', async (req, res, next) => {
  try {
    const count = Number(req.query.count) || 50;
    const users = await generateMockUsers(count);
    res.status(200).json({ status: 'success', count: users.length, payload: users });
  } catch (err) { next(err); }
});

/** GET /api/mocks/mockingpets?count=20
 *  (Migrado aquí) Genera mascotas mock (NO inserta).
 */
router.get('/mockingpets', (req, res, next) => {
  try {
    const count = Number(req.query.count) || 20;
    const pets = generateMockPets(count);
    res.status(200).json({ status: 'success', count: pets.length, payload: pets });
  } catch (err) { next(err); }
});

/** POST /api/mocks/generateData
 * Body JSON: { "users": number, "pets": number }
 * Genera e INSERTA en la base los registros pedidos y devuelve ids.
 */
router.post('/generateData', async (req, res, next) => {
  try {
    const usersQty = Number(req.body?.users) || 0;
    const petsQty  = Number(req.body?.pets) || 0;

    const result = { inserted: { users: 0, pets: 0 }, ids: { users: [], pets: [] } };

    if (usersQty > 0) {
      const mockUsers = await generateMockUsers(usersQty);
      const createdUsers = await User.insertMany(mockUsers, { ordered: false });
      result.inserted.users = createdUsers.length;
      result.ids.users = createdUsers.map(u => u._id);
    }

    if (petsQty > 0) {
      const mockPets = generateMockPets(petsQty);
      const createdPets = await Pet.insertMany(mockPets, { ordered: false });
      result.inserted.pets = createdPets.length;
      result.ids.pets = createdPets.map(p => p._id);
    }

    res.status(201).json({ status: 'success', ...result });
  } catch (err) {
    // Si hay duplicados de email, responder parcial
    if (err?.writeErrors?.length) {
      const dupCount = err.writeErrors.filter(e => e.code === 11000).length;
      return res.status(207).json({
        status: 'partial',
        message: 'Algunos documentos no se insertaron (posibles duplicados).',
        detail: { dupCount }
      });
    }
    next(err);
  }
});

module.exports = router;
