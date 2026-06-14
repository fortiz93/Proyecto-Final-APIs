import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const create = async (data) => {
  return await prisma.user.create({
    data,
    select: { id: true, email: true, username: true, name: true, role: true }
  });
};

export const findByEmail = async (email) => {
  return await prisma.user.findUnique({ where: { email } });
};

export const findById = async (id) => {
  return await prisma.user.findUnique({
    where: { id: Number(id) },
    select: { id: true, email: true, username: true, name: true, role: true }
  });
};

export const findAll = async () => {
  return await prisma.user.findMany({
    select: { id: true, email: true, username: true, name: true, role: true }
  });
};

export const update = async (id, data) => {
  return await prisma.user.update({
    where: { id: Number(id) },
    data,
    select: { id: true, email: true, username: true, name: true, role: true }
  });
};

export const remove = async (id) => {
  return await prisma.user.delete({
    where: { id: Number(id) }
  });
};