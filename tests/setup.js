import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TEST_DATA_FILE = path.join(__dirname, '../src/data/expenses.json');

export async function setupTestEnv() {
  const initialData = [];
  await fs.writeFile(TEST_DATA_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
}

export async function cleanupTestEnv() {
  const initialData = [];
  await fs.writeFile(TEST_DATA_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
}
