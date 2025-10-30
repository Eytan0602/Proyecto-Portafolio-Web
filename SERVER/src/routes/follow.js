import express from 'express';
import { followUser, unfollowUser } from '../controllers/follows.js';
import { verifyToken } from '../middleware/authMiddleware.js'; // Necesitas un middleware que agregue req.userId desde el token

const router = express.Router();

// Seguir a un usuario
router.post('/:id', verifyToken, followUser);

// Dejar de seguir
router.delete('/:id', verifyToken, unfollowUser);

export default router;
