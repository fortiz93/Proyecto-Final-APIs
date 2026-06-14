import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string()
    .trim()
    .min(1, { message: "El correo electrónico es obligatorio." })
    .email({ message: "El formato del correo electrónico no es válido." }),

  password: z.string()
    .min(1, { message: "La contraseña es obligatoria." })
    .min(6, { message: "La contraseña debe tener al menos 6 caracteres." }),

  name: z.string()
    .trim()
    .min(1, { message: "El nombre es obligatorio." })
    .min(2, { message: "El nombre debe tener al menos 2 caracteres." })
    .max(50, { message: "El nombre no puede exceder los 50 caracteres." }),

  username: z.string()
    .trim()
    .min(1, { message: "El nombre de usuario es obligatorio." })
    .min(3, { message: "El nombre de usuario debe tener al menos 3 caracteres." })
    .max(20, { message: "El nombre de usuario no puede exceder los 20 caracteres." })
});

export const loginSchema = z.object({
  email: z.string()
    .trim()
    .min(1, { message: 'El correo electrónico es obligatorio.' })
    .email({ message: 'El formato del correo electrónico no es válido.' }),
    
  password: z.string()
    .min(1, { message: 'La contraseña es obligatoria.' })
});