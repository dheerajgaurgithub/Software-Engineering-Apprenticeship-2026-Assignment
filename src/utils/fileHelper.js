import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../data');
const EXPENSES_FILE = path.join(DATA_DIR, 'expenses.json');

export async function readExpenses() {
  try {
    const data = await fs.readFile(EXPENSES_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

export async function writeExpenses(expenses) {
  await fs.writeFile(EXPENSES_FILE, JSON.stringify(expenses, null, 2), 'utf-8');
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
