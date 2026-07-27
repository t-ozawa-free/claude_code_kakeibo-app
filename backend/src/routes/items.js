import { Router } from 'express';
import { db } from '../db.js';

const router = Router();

router.get('/', async (req, res) => {
  const items = [...db.data.items].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  res.json(items);
});

export default router;
