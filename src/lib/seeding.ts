import { seedDatabase } from '../utils/seeding';

const seedData = {
  users: [
    { name: 'John Doe', email: 'john@example.com', roleId: 1 },
    { name: 'Jane Smith', email: 'jane@example.com', roleId: 2 }
  ],
  projects: [
    { name: 'Project A', ownerId: 1 },
    { name: 'Project B', ownerId: 2 }
  ]
  // Add other entities as needed
};

export const runSeeding = async () => {
  try {
    await seedDatabase(seedData);
    console.log('Seeding completed successfully');
  } catch (err) {
    console.error('Error during seeding', err);
  }
};