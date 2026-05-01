import express from 'express';
import { login, register } from './auth/auth.controller.js';
import { currentUser } from './users/user.controller.js';
import { authMiddleware, adminMiddleware } from './middlewares/auth.middleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/user', authMiddleware, currentUser);

router.get("/administrador", authMiddleware, adminMiddleware, (req, res) => {
    res.send("Administrador");
});

export default router;