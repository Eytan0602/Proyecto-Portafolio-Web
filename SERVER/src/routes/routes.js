import express from 'express';
import { register, login, getMe } from '../controllers/authController.js';
import { createPost, getPosts } from '../controllers/postController.js';
import { addComment, getComments } from '../controllers/commentController.js';
import { follow, unfollow } from '../controllers/followController.js';
import { getUser } from '../controllers/userController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Auth
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/auth/me', verifyToken, getMe);

// Posts
router.post('/posts', verifyToken, createPost);
router.get('/posts', getPosts);

// Comments
router.post('/comments', verifyToken, addComment);
router.get('/comments/:postId', getComments);

// Follows
router.post('/follow/:id', verifyToken, follow);
router.delete('/follow/:id', verifyToken, unfollow);

// Users
router.get('/users/:id', getUser);

export default router;
