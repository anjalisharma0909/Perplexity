import { Router } from 'express';
import { register } from '../controllers/auth.controller.js';
import { registerValidator } from '../validators/auth.validators.js';

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @body { username, email, password}
 * @returns { user : { id, username, emai}, token}
 */

authRouter.post('/register', registerValidator, register);

export default authRouter;