import request from 'supertest';
import app from '../app';
describe('Database Integration Tests', () => {
  it('should create a project', async () => {
    const response = await request(app).post('/projects').send({ name: 'New Project' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
  it('should get project tasks', async () => {
    const response = await request(app).get('/projects/1/tasks');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
  it('should update a project', async () => {
    const response = await request(app).put('/projects/1').send({ name: 'Updated Project' });
    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Updated Project');
  });
  it('should delete a project', async () => {
    const response = await request(app).delete('/projects/1');
    expect(response.status).toBe(204);
  });
});