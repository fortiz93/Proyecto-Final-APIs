import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as userRepository from '../repositories/userRepository.js';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const register = async ({ email, password, name, username }) => {

  const existingEmail = await userRepository.findByEmail(email);
  if (existingEmail) {
    const error = new Error('EMAIL_ALREADY_EXISTS');
    error.statusCode = 400;
    throw error;
  }

  
  const existingUsername = await prisma.user.findUnique({ where: { username } });
  if (existingUsername) {
    const error = new Error('USERNAME_ALREADY_EXISTS');
    error.statusCode = 400;
    throw error;
  }


  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  return await userRepository.create({
    email,
    password: hashedPassword,
    name,
    username
  });
};

export const login = async ({ email, password }) => {
  const user = await userRepository.findByEmail(email);
  if (!user) {
    const error = new Error('INVALID_CREDENTIALS');
    error.statusCode = 401;
    throw error;
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    const error = new Error('INVALID_CREDENTIALS');
    error.statusCode = 401;
    throw error;
  }

  const tokenExpireTime = process.env.JWT_EXPIRES_IN || '10m';

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role }, 
    process.env.JWT_SECRET,
    { expiresIn: tokenExpireTime } 
  );

  return { token };
};