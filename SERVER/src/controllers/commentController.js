import { db } from '../config/db.js';

export const addComment = async (req, res) => {
  const { post_id, text } = req.body;
  try {
    await db.query('INSERT INTO comments (post_id, user_id, text) VALUES (?, ?, ?)', [post_id, req.userId, text]);
    res.json({ message: 'Comentario agregado' });
  } catch {
    res.status(500).json({ message: 'Error al comentar' });
  }
};

export const getComments = async (req, res) => {
  const { postId } = req.params;
  const [rows] = await db.query(`
    SELECT c.*, u.username, u.avatar 
    FROM comments c 
    JOIN users u ON c.user_id = u.id 
    WHERE c.post_id = ? 
    ORDER BY c.created_at ASC
  `, [postId]);
  res.json(rows);
};
