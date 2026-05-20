import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validate } from '../../../middleware/validate';
import { registerSchema, loginSchema } from '../validation/auth.validation';
import { requireAuth, requireRole } from '../../../middleware/auth';

const router = Router();
const controller = new AuthController();

router.post('/register', validate(registerSchema), controller.register);
router.post('/login', validate(loginSchema), controller.login);
router.get('/me', requireAuth, controller.getCurrentUser);
router.get('/users', requireAuth, requireRole(['Admin', 'Sales']), controller.getUsers);

export default router;
