import { Users, Projects } from '../models';
export const userFixture = async () => {
  return await Users.bulkCreate([
    { username: 'user1', email: 'user1@example.com' },
    { username: 'user2', email: 'user2@example.com' }
  ]);
};
export const projectFixture = async (userId) => {
  return await Projects.bulkCreate([
    { userId, name: 'Project 1' },
    { userId, name: 'Project 2' }
  ]);
};