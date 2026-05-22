const request  = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let app;
let mongoServer;

// ── Start in-memory MongoDB before all tests ─────────────
beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  process.env.MONGO_URI = mongoServer.getUri();
  process.env.NODE_ENV  = 'test';
  await mongoose.connect(process.env.MONGO_URI);
  app = require('../src/server');
});

// ── Disconnect after all tests ───────────────────────────
afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

// ── Clear DB between each test ───────────────────────────
afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

// ── Test Data ────────────────────────────────────────────
const sampleContact = {
  name:    'John Doe',
  email:   'john.doe@example.com',
  phone:   '9876543210',
  address: '123 Main Street, Chennai',
  company: 'Tech Corp'
};

// ── Test Suite ───────────────────────────────────────────
describe('🧪 Contact Management API', () => {

  test('✅ Health check returns OK', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });

  test('✅ POST /api/contacts - Create a contact', async () => {
    const res = await request(app).post('/api/contacts').send(sampleContact);
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('John Doe');
    expect(res.body.data.email).toBe('john.doe@example.com');
  });

  test('✅ GET /api/contacts - Get all contacts', async () => {
    await request(app).post('/api/contacts').send(sampleContact);
    const res = await request(app).get('/api/contacts');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.count).toBe(1);
  });

  test('✅ GET /api/contacts/:id - Get contact by ID', async () => {
    const create = await request(app).post('/api/contacts').send(sampleContact);
    const id  = create.body.data._id;
    const res = await request(app).get(`/api/contacts/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data._id).toBe(id);
  });

  test('✅ PUT /api/contacts/:id - Update a contact', async () => {
    const create = await request(app).post('/api/contacts').send(sampleContact);
    const id  = create.body.data._id;
    const res = await request(app).put(`/api/contacts/${id}`).send({ name: 'Jane Doe' });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.name).toBe('Jane Doe');
  });

  test('✅ DELETE /api/contacts/:id - Delete a contact', async () => {
    const create = await request(app).post('/api/contacts').send(sampleContact);
    const id  = create.body.data._id;
    const res = await request(app).delete(`/api/contacts/${id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test('❌ GET /api/contacts/:id - Returns 404 for invalid ID', async () => {
    const res = await request(app).get('/api/contacts/000000000000000000000000');
    expect(res.statusCode).toBe(404);
  });

  test('❌ POST /api/contacts - Fails without required fields', async () => {
    const res = await request(app).post('/api/contacts').send({ phone: '1234567890' });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test('❌ POST /api/contacts - Fails with duplicate email', async () => {
    await request(app).post('/api/contacts').send(sampleContact);
    const res = await request(app).post('/api/contacts').send(sampleContact);
    expect(res.statusCode).toBe(400);
  });
});