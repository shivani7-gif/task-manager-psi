import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/server.js';

let token;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await request(app).post('/api/auth/register').send({ email: 't@t.com', password: 'Secret123' });
  const login = await request(app).post('/api/auth/login').send({ email: 't@t.com', password: 'Secret123' });
  token = login.body.token;
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

describe('Tasks', () => {
  it('creates and fetches tasks', async () => {
    const create = await request(app)
      .post('/api/tasks')
      .set('Authorization', `Bearer ${token}`)
      .field('title', 'Test Task')
      .field('priority', 'HIGH');
    expect(create.statusCode).toBe(201);

    const list = await request(app)
      .get('/api/tasks')
      .set('Authorization', `Bearer ${token}`);
    expect(list.statusCode).toBe(200);
    expect(Array.isArray(list.body.data)).toBe(true);
  });
});
