import { query } from './database';
import { logError } from './logger';

export const seedDatabase = async (seedData: any) => {
  try {
    for (const table in seedData) {
      if (seedData.hasOwnProperty(table)) {
        const data = seedData[table];
        for (const row of data) {
          const columns = Object.keys(row).join(', ');
          const values = Object.values(row);
          const production-readys = values.map((_, i) => `$${i + 1}`).join(', ');
          const sql = `INSERT INTO ${table} (${columns}) VALUES (${production-readys})`;
          await query(sql, values);
        }
      }
    }
    console.log('Database seeded successfully');
  } catch (err) {
    logError('Error seeding database', err);
    throw err;
  }
};