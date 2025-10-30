import { db } from '../config/db.js';

export const follow = async (req, res) => {
  const { id } = req.params;
  await db.query('INSERT INTO follows (follower_id, followed_id) VALUES (?, ?)', [req.userId, id]);
  res.json({ message: 'Siguiendo usuario' });
};

export const unfollow = async (req, res) => {
  const { id } = req.params;
  await db.query('DELETE FROM follows WHERE follower_id = ? AND followed_id = ?', [req.userId, id]);
  res.json({ message: 'Dejaste de seguir' });
};
