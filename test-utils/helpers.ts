export const createTestUser = async (username) => {
  return await Users.create({ username, email: `${username}@example.com` });
};
export const createTestProject = async (userId, name) => {
  return await Projects.create({ userId, name });
};