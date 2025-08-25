import request from 'supertest';
import app from '../app';
import { testUser } from '../test-utils/tests';

describe('Authentication Integration Tests', () => {
  it('should register and login a user', async () => {
    const registerRes = await request(app)
      .post('/register')
      .send(testUser.newUser);
    expect(registerRes.statusCode).toEqual(201);

    const loginRes = await request(app)
      .post('/login')
      .send(testUser.validCredentials);
    expect(loginRes.statusCode).toEqual(200);
    expect(loginRes.body).toHaveProperty('token');
  });
});