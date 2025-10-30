import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './routes/routes.js';
import postRoutes from "./routes/posts.js";
import commentsRouter from './routes/comments.js';
import followsRouter from './routes/follows.js';
import usersRouter from './routes/users.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', router);
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use('/api/comments', commentsRouter);
app.use('/api/follow', followsRouter);
app.use('/api/users', usersRouter);

app.listen(process.env.PORT, () =>
  console.log(` wa Servidor corriendo en http://localhost:${process.env.PORT}`)
);
