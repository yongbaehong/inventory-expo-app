import { db } from './client';

interface Item {
  id: number;
  name: string;
  quantity: number;
  created_at: string;
}

// Create tables
export const initDatabase = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Insert sample data if empty
  const result = db.getFirstSync('SELECT COUNT(*) as count FROM items') as { count: number };
  if (result.count === 0) {
    db.runSync('INSERT INTO items (name, quantity) VALUES (?, ?)', ['Sample Item 1', 10]);
    db.runSync('INSERT INTO items (name, quantity) VALUES (?, ?)', ['Sample Item 2', 5]);
  }
};

export const getItems = (): Item[] => {
  return db.getAllSync('SELECT * FROM items ORDER BY created_at DESC') as Item[];
};

export const addItem = (name: string, quantity: number) => {
  return db.runSync('INSERT INTO items (name, quantity) VALUES (?, ?)', [name, quantity]);
};