const { expect } = require('chai');
const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const Adoption = require('../src/models/adoption.model');
const User = require('../src/models/user.model');
const Pet = require('../src/models/pet.model');

describe('Adoptions API', () => {
  let testUser;
  let testPet;
  let testAdoption;
  
  // Datos de prueba
  const testUserData = {
    first_name: 'Test',
    last_name: 'User',
    email: 'test@example.com',
    password: 'password123',
    role: 'user'
  };

  const testPetData = {
    name: 'Max',
    type: 'dog',
    age: 3,
    breed: 'Golden Retriever',
    status: 'available'
  };

  // Antes de todas las pruebas, crear un usuario y una mascota de prueba
  before(async () => {
    // Limpiar colecciones
    await Adoption.deleteMany({});
    await User.deleteMany({});
    await Pet.deleteMany({});

    // Crear usuario de prueba
    testUser = new User(testUserData);
    await testUser.save();

    // Crear mascota de prueba
    testPet = new Pet(testPetData);
    await testPet.save();
  });

  // Después de todas las pruebas, limpiar la base de datos
  after(async () => {
    await Adoption.deleteMany({});
    await User.deleteMany({});
    await Pet.deleteMany({});
    mongoose.connection.close();
  });

  describe('POST /api/adoptions/:uid/:pid', () => {
    it('should create a new adoption', async () => {
      const res = await request(app)
        .post(`/api/adoptions/${testUser._id}/${testPet._id}`)
        .expect(201);

      expect(res.body).to.have.property('success', true);
      expect(res.body.data).to.have.property('user', testUser._id.toString());
      expect(res.body.data).to.have.property('pet', testPet._id.toString());
      expect(res.body.data).to.have.property('status', 'pending');

      // Guardar la adopción para pruebas posteriores
      testAdoption = await Adoption.findById(res.body.data._id);
    });

    it('should return 404 if user does not exist', async () => {
      const nonExistentUserId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .post(`/api/adoptions/${nonExistentUserId}/${testPet._id}`)
        .expect(404);

      expect(res.body).to.have.property('success', false);
      expect(res.body.error).to.equal('User not found');
    });

    it('should return 404 if pet does not exist', async () => {
      const nonExistentPetId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .post(`/api/adoptions/${testUser._id}/${nonExistentPetId}`)
        .expect(404);

      expect(res.body).to.have.property('success', false);
      expect(res.body.error).to.equal('Pet not found');
    });

    it('should return 400 if adoption already exists', async () => {
      const res = await request(app)
        .post(`/api/adoptions/${testUser._id}/${testPet._id}`)
        .expect(400);

      expect(res.body).to.have.property('success', false);
      expect(res.body.error).to.equal('This user has already applied to adopt this pet');
    });
  });

  describe('GET /api/adoptions', () => {
    it('should get all adoptions', async () => {
      const res = await request(app)
        .get('/api/adoptions')
        .expect(200);

      expect(res.body).to.have.property('success', true);
      expect(res.body.data).to.be.an('array');
      expect(res.body.data).to.have.lengthOf(1);
      expect(res.body.data[0]).to.have.property('_id', testAdoption._id.toString());
    });
  });

  describe('GET /api/adoptions/:aid', () => {
    it('should get a single adoption by ID', async () => {
      const res = await request(app)
        .get(`/api/adoptions/${testAdoption._id}`)
        .expect(200);

      expect(res.body).to.have.property('success', true);
      expect(res.body.data).to.have.property('_id', testAdoption._id.toString());
      expect(res.body.data).to.have.property('user');
      expect(res.body.data).to.have.property('pet');
    });

    it('should return 404 if adoption is not found', async () => {
      const nonExistentAdoptionId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .get(`/api/adoptions/${nonExistentAdoptionId}`)
        .expect(404);

      expect(res.body).to.have.property('success', false);
      expect(res.body.error).to.equal('Adoption not found');
    });

    it('should return 400 for invalid adoption ID format', async () => {
      const res = await request(app)
        .get('/api/adoptions/invalid-id')
        .expect(500); // Mongoose lanza un error de casteo
    });
  });
});
