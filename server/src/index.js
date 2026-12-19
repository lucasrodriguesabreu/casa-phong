import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler } from './middleware/validate.js';
import { pool } from './db/pool.js';
import { authRouter } from './routes/auth.js';

const app = express();

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: env.clientOrigin, credentials: true }));
app.use(express.json({ limit: '50kb' }));
app.use(cookieParser());

app.get('/api/health', async (req, res) => {
  await pool.query('SELECT 1');
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);

app.use('/api', (req, res) => res.status(404).json({ error: 'Rota não encontrada' }));
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`API Phong.it em http://localhost:${env.port}`);
});
