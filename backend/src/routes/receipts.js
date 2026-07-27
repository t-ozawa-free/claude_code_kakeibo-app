import { Router } from 'express';
import multer from 'multer';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { db } from '../db.js';
import { extractReceipt } from '../claude.js';
import { buildReceiptWarnings } from '../validation.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

const router = Router();

const SUPPORTED_MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const EXTENSION_TO_MEDIA_TYPE = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
};

function resolveMediaType(file) {
  if (SUPPORTED_MEDIA_TYPES.includes(file.mimetype)) {
    return file.mimetype;
  }
  const ext = path.extname(file.originalname || '').toLowerCase();
  return EXTENSION_TO_MEDIA_TYPE[ext] || null;
}

router.post('/', upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: '画像ファイルが送信されていません。' });
  }

  const mediaType = resolveMediaType(req.file);
  if (!mediaType) {
    return res.status(400).json({ error: '対応していない画像形式です(jpeg/png/gif/webpのみ対応)。' });
  }

  const extracted = await extractReceipt(req.file.buffer, mediaType);
  const warnings = buildReceiptWarnings(extracted, db.data.receipts);

  const receiptId = randomUUID();
  const createdAt = new Date().toISOString();

  const receipt = {
    id: receiptId,
    store: extracted.store,
    date: extracted.date,
    total: extracted.total,
    createdAt,
  };

  const items = extracted.items.map((item) => ({
    id: randomUUID(),
    receiptId,
    store: extracted.store,
    date: extracted.date,
    name: item.name,
    amount: item.amount,
    category: item.category,
  }));

  db.data.receipts.push(receipt);
  db.data.items.push(...items);
  await db.write();

  res.status(201).json({ receipt, items, warnings });
});

export default router;
