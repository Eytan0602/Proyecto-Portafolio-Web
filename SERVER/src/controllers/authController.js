import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { db } from '../config/db.js';
import dotenv from 'dotenv';
dotenv.config();

export const register = async (req, res) => {
  const { name, username, password } = req.body;
  try {
    const [existing] = await db.query('SELECT id FROM users WHERE username = ?', [username]);
    if (existing.length > 0) return res.status(400).json({ message: 'Usuario ya existe' });

    const hashed = await bcrypt.hash(password, 10);
    await db.query('INSERT INTO users (name, username, password) VALUES (?, ?, ?)', [name, username, hashed]);
    res.json({ message: 'Usuario registrado correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error en registro', error: err });
  }
};

export const login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    if (rows.length === 0) return res.status(400).json({ message: 'Usuario o contraseña incorrectos' });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Usuario o contraseña incorrectos' });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ message: 'Login exitoso', token, user });
  } catch (err) {
    res.status(500).json({ message: 'Error al iniciar sesión', error: err });
  }
};

export const getMe = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, name, username, bio, avatar FROM users WHERE id = ?', [req.userId]);
    res.json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Error al obtener perfil' });
  }
};
