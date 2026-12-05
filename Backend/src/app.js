import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth.routes.js';
import morgan from 'morgan';

const app = express();



// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true, // cookies ya session ke liye
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

// Auth routes
app.use('/api/auth', authRouter);

// Health check
app.get('/', (_req, res) => {
  res.status(200).json({ message: 'API server is running' });
});

export default app;
