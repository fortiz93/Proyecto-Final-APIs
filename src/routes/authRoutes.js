import { Router } from 'express';
import * as authController from '../controllers/authController.js';
import { validateRequest } from '../middlewares/validateRequest.js'; // Tus validaciones con safeParse
import { registerSchema, loginSchema } from '../validators/authValidator.js';
import { isAuth } from '../middlewares/isAuth.js'; // Tu candado de JWT con manejo de TokenExpiredError

const router = Router();


router.post('/register', validateRequest(registerSchema), authController.register);
router.post('/login', validateRequest(loginSchema), authController.login);


router.get('/users', isAuth, authController.getAllUsers); 
router.put('/users/:id', isAuth, authController.updateUser);
router.delete('/users/:id', isAuth, authController.deleteUser);

export default router;