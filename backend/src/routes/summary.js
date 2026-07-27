import { Router } from 'express';
import { db } from '../db.js';

const router = Router();

router.get('/category', (req, res) => {
  const totals = {};
  for (const item of db.data.items) {
    totals[item.category] = (totals[item.category] || 0) + item.amount;
  }
  const result = Object.entries(totals).map(([category, total]) => ({ category, total }));
  res.json(result);
});

router.get('/monthly', (req, res) => {
  const totals = {};
  for (const item of db.data.items) {
    const month = (item.date || '').slice(0, 7); // "YYYY-MM"
    if (!month) continue;
    totals[month] = (totals[month] || 0) + item.amount;
  }
  const result = Object.entries(totals)
    .map(([month, total]) => ({ month, total }))
    .sort((a, b) => a.month.localeCompare(b.month));
  res.json(result);
});

export default router;
