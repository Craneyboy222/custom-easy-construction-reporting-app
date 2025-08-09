import prisma from '../lib/database';

export const getUsers = async () => {
  return await prisma.user.findMany();
};

export const createUser = async (data: { name: string; email: string; passwordHash: string; role: string }) => {
  return await prisma.user.create({ data });
};