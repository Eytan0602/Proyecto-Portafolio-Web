import { db } from '../config/db.js';

export const getUser = async (req, res) => {
  const { id } = req.params;
  const [rows] = await db.query(`
    SELECT 
      u.id, u.name, u.username, u.bio, u.avatar,
      (SELECT COUNT(*) FROM follows WHERE followed_id = u.id) AS followers,
      (SELECT COUNT(*) FROM follows WHERE follower_id = u.id) AS following
    FROM users u WHERE u.id = ?`, [id]);
  res.json(rows[0]);
};
