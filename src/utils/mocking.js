const { faker } = require('@faker-js/faker');
const bcrypt = require('bcryptjs');

const PASSWORD_PLAINTEXT = 'coder123';
let CACHED_HASH = null;

async function getPasswordHash() {
  if (!CACHED_HASH) {
    const salt = await bcrypt.genSalt(10);
    CACHED_HASH = await bcrypt.hash(PASSWORD_PLAINTEXT, salt);
  }
  return CACHED_HASH;
}

/** Genera N usuarios mock con formato tipo Mongo (sin _id), password encriptada, role user|admin, pets [] */
async function generateMockUsers(n = 50) {
  const hash = await getPasswordHash();
  const roles = ['user', 'admin'];
  return Array.from({ length: n }).map(() => {
    const first = faker.person.firstName();
    const last  = faker.person.lastName();
    return {
      first_name: first,
      last_name:  last,
      email:      faker.internet.email({ firstName: first, lastName: last }).toLowerCase(),
      password:   hash,
      role:       roles[Math.floor(Math.random() * roles.length)],
      pets:       [],
      createdAt:  new Date(),
      updatedAt:  new Date(),
      __v:        0
    };
  });
}

/** Genera N mascotas mock (sin _id) */
function generateMockPets(n = 20) {
  const speciesPool = ['dog','cat','hamster','parrot','turtle'];
  return Array.from({ length: n }).map(() => ({
    name: faker.animal.petName(),
    species: speciesPool[Math.floor(Math.random() * speciesPool.length)],
    adopted: faker.datatype.boolean(),
    createdAt: new Date(),
    updatedAt: new Date(),
    __v: 0
  }));
}

module.exports = { generateMockUsers, generateMockPets };
