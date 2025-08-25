
import DatabaseService from './DatabaseService';

class SeedingService {
  async seed(): Promise<void> {
    try {
      // Example seed data
      const usersQuery = 'INSERT INTO Users (name, email) VALUES ($1, $2)';
      await DatabaseService.query(usersQuery, ['Admin User', 'admin@example.com']);
      console.log('Seeding completed successfully');
    } catch (err) {
      console.error('Seeding error:', err);
      throw new Error('Seeding failed');
    }
  }
}

export default new SeedingService();
