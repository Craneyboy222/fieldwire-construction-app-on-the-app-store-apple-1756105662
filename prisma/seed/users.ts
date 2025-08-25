/* User seed data */

import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
  await prisma.user.createMany({
    data: [
      { email: 'admin@example.com', password_hash: 'hashedpassword123', full_name: 'Admin User' },
      { email: 'manager@example.com', password_hash: 'hashedpassword123', full_name: 'Manager User' },
      { email: 'contributor@example.com', password_hash: 'hashedpassword123', full_name: 'Contributor User' }
    ],
    skipDuplicates: true
  });
}