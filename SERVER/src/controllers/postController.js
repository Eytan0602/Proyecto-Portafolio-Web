import { db } from '../config/db.js';

export const createPost = async (req, res) => {
  const { content } = req.body;
  try {
    await db.query('INSERT INTO posts (user_id, content) VALUES (?, ?)', [req.userId, content]);
    res.json({ message: 'Post creado' });
  } catch {
    res.status(500).json({ message: 'Error al crear post' });
  }
};

export const getPosts = async (req, res) => {
  const [posts] = await db.query(`
    SELECT p.*, u.username, u.name, u.avatar 
    FROM posts p 
    JOIN users u ON u.id = p.user_id 
    ORDER BY p.created_at DESC
  `);
  res.json(posts);
};
