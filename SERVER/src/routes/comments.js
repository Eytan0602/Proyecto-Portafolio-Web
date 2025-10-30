import express from 'express';
import { addComment, getComments } from '../controllers/comments.js';
import { verifyToken } from '../middleware/authMiddleware.js'; // Necesitas un middleware que agregue req.userId desde el token

const router = express.Router();

// Crear comentario (requiere token)
router.post('/', verifyToken, addComment);

// Obtener comentarios por post
router.get('/:postId', getComments);

export default router;
