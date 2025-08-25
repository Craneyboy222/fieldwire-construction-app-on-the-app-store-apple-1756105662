import { login, register } from '../services/auth';
import { testUser } from '../test-utils/tests';

describe('Authentication Service', () => {
  it('should login a user with valid credentials', async () => {
    const response = await login(testUser.validCredentials);
    expect(response).toHaveProperty('token');
  });

  it('should not login a user with invalid credentials', async () => {
    await expect(login(testUser.invalidCredentials)).rejects.toThrow('Invalid credentials');
  });

  it('should register a new user', async () => {
    const response = await register(testUser.newUser);
    expect(response).toHaveProperty('id');
  });
});