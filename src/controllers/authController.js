import * as authService from '../services/authService.js';
import * as userRepository from '../repositories/userRepository.js';
import { MESSAGES, ResponseManager } from '../config/messages/indexMessages.js';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();


export const register = async (req, res) => {
  try {
    const { email, password, name, username } = req.body;
    await authService.register({ email, password, name, username });
    return ResponseManager.success(res, 201, MESSAGES.AUTH.REGISTER_SUCCESS);
  } catch (error) {
    if (error.message === 'EMAIL_ALREADY_EXISTS') {
      return ResponseManager.error(res, error.statusCode, MESSAGES.AUTH.EMAIL_ALREADY_EXISTS);
    }
    if (error.message === 'USERNAME_ALREADY_EXISTS') {
      return ResponseManager.error(res, error.statusCode, "El nombre de usuario ya se encuentra registrado.");
    }
    return ResponseManager.error(res, 500, MESSAGES.SYSTEM.INTERNAL_SERVER_ERROR, error.message);
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await authService.login({ email, password });
    return ResponseManager.success(res, 200, MESSAGES.AUTH.LOGIN_SUCCESS, data);
  } catch (error) {
    if (error.message === 'INVALID_CREDENTIALS') {
      return ResponseManager.error(res, error.statusCode, MESSAGES.AUTH.INVALID_CREDENTIALS);
    }
    return ResponseManager.error(res, 500, MESSAGES.SYSTEM.INTERNAL_SERVER_ERROR, error.message);
  }
};


export const getAllUsers = async (req, res) => {
  try {
    const usuarioLogueado = req.user; 

    if (usuarioLogueado.role === 'USER') {
      const miPerfil = await prisma.user.findUnique({
        where: { id: usuarioLogueado.id },
        select: { id: true, name: true, email: true, username: true, role: true }
      });
      return ResponseManager.success(res, 200, "Perfil de usuario obtenido.", miPerfil);
    }

    if (usuarioLogueado.role === 'ADMIN') {
      const allUsers = await userRepository.findAll();
      return ResponseManager.success(res, 200, "Listado completo de usuarios (Modo Administrador).", allUsers);
    }
  } catch (error) {
    return ResponseManager.error(res, 500, MESSAGES.SYSTEM.INTERNAL_SERVER_ERROR, error.message);
  }
};


export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, name, username } = req.body;
    const usuarioLogueado = req.user;


    if (usuarioLogueado.role !== 'ADMIN' && Number(id) !== Number(usuarioLogueado.id)) {
      return ResponseManager.error(res, 403, "No tienes permiso para modificar el perfil de otro usuario.");
    }

    if (email) {
      const userWithTargetEmail = await userRepository.findByEmail(email);
      if (userWithTargetEmail && userWithTargetEmail.id !== Number(id)) {
        return ResponseManager.error(res, 400, "El correo electrónico ya se encuentra registrado por otro usuario.");
      }
    }

    const updatedUser = await userRepository.update(id, { email, name, username });
    return ResponseManager.success(res, 200, "Perfil actualizado con éxito.", updatedUser);
  } catch (error) {
    return ResponseManager.error(res, 500, "Error al actualizar el usuario.", error.message);
  }
};


export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioLogueado = req.user;

    if (usuarioLogueado.role !== 'ADMIN' && Number(id) !== Number(usuarioLogueado.id)) {
      return ResponseManager.error(res, 403, "No tienes permiso para eliminar a otro usuario.");
    }

    await userRepository.remove(id);
    return ResponseManager.success(res, 200, "Usuario eliminado con éxito.");
  } catch (error) {
    return ResponseManager.error(res, 500, "Error al eliminar el usuario.", error.message);
  }
};