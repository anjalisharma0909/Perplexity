import { Router } from 'express';
import { register, login, verifyEmail, getMe } from '../controllers/auth.controller.js';
import { registerValidator, loginValidator } from '../validators/auth.validators.js';
import { authUser } from "../middleware/auth.middleware.js";

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @body { username, email, password }
 */

authRouter.post('/register', registerValidator, register);

/**
 *@route POST api/auth/login
 *@desc login usre and return jwt token
 *@access public
 *@body { email, password}
 */
authRouter.post('/login', loginValidator, login);

/**
 * @route GET /api/auth/get-me
 * @desc Get current logged in users details
 * @access private
 */
authRouter.get('/get-me', authUser, getMe)

/**
 * @route GET /api/auth/verify-email
 * @desc verify users emaail address
 * @access public
 * @query { token }
 */

authRouter.get('/verify-email', verifyEmail);

export default authRouter;
