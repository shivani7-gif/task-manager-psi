import request from 'supertest';
import mongoose from 'mongoose';
import app from '../src/server.js';

const mongo = process.env.MONGO_URI || 'mongodb://localhost:27017/taskmanager_test';

beforeAll(async () => {
  await mongoose.connect(mongo);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

describe('Auth', () => {
  it('registers and logs in a user', async () => {
    const email = 'user@test.com';
    const password = 'Secret123';
    const reg = await request(app).post('/api/auth/register').send({ email, password });
    expect(reg.statusCode).toBe(201);

    const login = await request(app).post('/api/auth/login').send({ email, password });
    expect(login.statusCode).toBe(200);
    expect(login.body.token).toBeDefined();
  });
});
