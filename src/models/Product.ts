import prisma from '../lib/database';

export const getProjects = async () => {
  return await prisma.project.findMany();
};

export const createProject = async (data: { name: string; description: string; startDate: Date; endDate: Date; userId: number }) => {
  return await prisma.project.create({ data });
};