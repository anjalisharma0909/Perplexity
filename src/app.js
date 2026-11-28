import cookieParser from 'cookie-parser';
import express from 'express';
import authRouter from './routes/auth.routes.js';

const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/auth', authRouter);

//health check
app.get('/', (_req, res) => {
  res.status(200).json({ message: 'API server is running' });
});

app.use("/api/auth", authRouter);
export default app;