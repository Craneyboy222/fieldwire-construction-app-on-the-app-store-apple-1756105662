import prisma from '../lib/database';

export async function createUser(data) {
  return await prisma.user.create({
    data,
  });
}

export async function getUserById(id: number) {
  return await prisma.user.findUnique({
    where: { id },
  });
}

export async function getAllUsers() {
  return await prisma.user.findMany();
}