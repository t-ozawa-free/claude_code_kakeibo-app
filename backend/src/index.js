import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import receiptsRouter from './routes/receipts.js';
import itemsRouter from './routes/items.js';
import summaryRouter from './routes/summary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '..', '..', '.env') });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/receipts', receiptsRouter);
app.use('/api/items', itemsRouter);
app.use('/api/summary', summaryRouter);

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'サーバーエラーが発生しました。' });
});

app.listen(PORT, () => {
  console.log(`APIサーバーがポート${PORT}で起動しました`);
});
