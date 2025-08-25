import { getUser, updateUser } from '../services/user';
import { testUser } from '../test-utils/tests';

describe('User Service', () => {
  it('should retrieve a user by ID', async () => {
    const user = await getUser(testUser.id);
    expect(user).toEqual(testUser.details);
  });

  it('should update a user profile', async () => {
    const updatedUser = await updateUser(testUser.id, testUser.updatedDetails);
    expect(updatedUser).toEqual(testUser.updatedDetails);
  });
});