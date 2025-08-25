import request from 'supertest';
import app from '../app';
import { testUser } from '../test-utils/tests';

describe('User Integration Tests', () => {
  it('should fetch and update user details', async () => {
    const fetchRes = await request(app)
      .get(`/users/${testUser.id}`)
      .set('Authorization', `Bearer ${testUser.token}`);
    expect(fetchRes.statusCode).toEqual(200);

    const updateRes = await request(app)
      .put(`/users/${testUser.id}`)
      .send(testUser.updatedDetails)
      .set('Authorization', `Bearer ${testUser.token}`);
    expect(updateRes.statusCode).toEqual(200);
  });
});