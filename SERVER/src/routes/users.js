import express from 'express';
import { getUser } from '../controllers/users.js';
import { verifyToken } from '../middleware/authMiddleware.js'; // Necesitas un middleware que agregue req.userId desde el token

const router = express.Router();

// Obtener info de un usuario por ID
router.get('/:id', verifyToken, getUser);

export default router;
