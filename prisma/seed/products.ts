/* Product seed data */

import { PrismaClient } from '@prisma/client';

export async function seedProjects(prisma: PrismaClient) {
  await prisma.project.createMany({
    data: [
      { name: 'Project Alpha', description: 'Alpha project description', user_id: 1 },
      { name: 'Project Beta', description: 'Beta project description', user_id: 1 },
      { name: 'Project Gamma', description: 'Gamma project description', user_id: 2 }
    ],
    skipDuplicates: true
  });
}