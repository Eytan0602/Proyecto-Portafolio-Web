import express from "express";
import jwt from "jsonwebtoken";
import db from "../db.js"; // tu conexión MySQL

const router = express.Router();

// Middleware para verificar token
function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ message: "No hay token" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, "secretkey", (err, user) => {
    if (err) return res.status(403).json({ message: "Token inválido" });
    req.user = user;
    next();
  });
}

// Crear post
router.post("/", verifyToken, (req, res) => {
  const { content } = req.body;
  const userId = req.user.id;

  if (!content) return res.status(400).json({ message: "Contenido vacío" });

  db.query(
    "INSERT INTO posts (user_id, content) VALUES (?, ?)",
    [userId, content],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Error al crear post" });
      res.json({ message: "Post creado", postId: result.insertId });
    }
  );
});

// Obtener todos los posts
router.get("/", (req, res) => {
  db.query(
    `SELECT p.id, p.content, p.created_at, u.username, u.name 
     FROM posts p 
     JOIN users u ON p.user_id = u.id 
     ORDER BY p.created_at DESC`,
    (err, rows) => {
      if (err) return res.status(500).json({ message: "Error al obtener posts" });
      res.json(rows);
    }
  );
});

export default router;
