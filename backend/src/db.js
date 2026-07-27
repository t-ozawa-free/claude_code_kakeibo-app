import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { JSONFilePreset } from 'lowdb/node';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

const dbFile = path.join(dataDir, 'db.json');
const defaultData = { receipts: [], items: [] };

export const db = await JSONFilePreset(dbFile, defaultData);
