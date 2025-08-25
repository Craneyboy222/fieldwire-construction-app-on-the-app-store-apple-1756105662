import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('should create a new project', async () => {
    const res = await request(app)
      .post('/projects')
      .send({ name: 'New Project' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });

  it('should get a list of projects', async () => {
    const res = await request(app).get('/projects');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toBeInstanceOf(Array);
  });
});