import { getConnection } from '../database';
import { Users, Projects, Tasks } from '../models';
describe('Database Unit Tests', () => {
  let connection;
  beforeAll(async () => {
    connection = await getConnection();
  });
  afterAll(async () => {
    await connection.close();
  });
  it('should create a user', async () => {
    const user = await Users.create({ username: 'testuser', email: 'test@example.com' });
    expect(user).toHaveProperty('id');
  });
  it('should retrieve a project', async () => {
    const project = await Projects.findOne({ where: { id: 1 } });
    expect(project).toHaveProperty('id', 1);
  });
  it('should update a task', async () => {
    let task = await Tasks.findOne({ where: { id: 1 } });
    task.title = 'Updated Task';
    await task.save();
    const updatedTask = await Tasks.findOne({ where: { id: 1 } });
    expect(updatedTask.title).toBe('Updated Task');
  });
  it('should delete a user', async () => {
    const user = await Users.create({ username: 'todelete', email: 'delete@example.com' });
    await user.destroy();
    const deletedUser = await Users.findOne({ where: { username: 'todelete' } });
    expect(deletedUser).toBeNull();
  });
});