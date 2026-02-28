import express from 'express';
import { createServer as createViteServer } from 'vite';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { MOCK_PLACES } from './src/data/mockData';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize MySQL/MariaDB Pool if DATABASE_URL is provided
const pool = process.env.DATABASE_URL
  ? mysql.createPool(process.env.DATABASE_URL)
  : null;

// Initialize Database Table and Seed Data
if (pool) {
  const initDb = async () => {
    try {
      // Drop existing table to force reseed with new images
      await pool.query('DROP TABLE IF EXISTS places');

      // Create places table
      await pool.query(`
        CREATE TABLE IF NOT EXISTS places (
          id VARCHAR(50) PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          description TEXT NOT NULL,
          image_url TEXT NOT NULL,
          budget_level VARCHAR(20) NOT NULL,
          category VARCHAR(50) NOT NULL,
          region VARCHAR(50) NOT NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
      `);

      // Create users table
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100),
          email VARCHAR(100) UNIQUE NOT NULL,
          budget_preference VARCHAR(20),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
      `);

      const [rows]: any = await pool.query('SELECT COUNT(*) as count FROM places');
      if (rows[0].count === 0) {
        console.log('Seeding database with initial places...');
        for (const place of Object.values(MOCK_PLACES)) {
          await pool.query(
            'INSERT INTO places (id, name, description, image_url, budget_level, category, region) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [place.id, place.name, place.description, place.imageUrl, place.budgetLevel, place.category, place.region]
          );
        }
        console.log('Database seeded successfully.');
      }
    } catch (err) {
      console.error('Error initializing database:', err);
    }
  };
  
  initDb();
} else {
  console.log('No DATABASE_URL provided. Falling back to in-memory mock data.');
}

// API Routes
app.get('/api/places', async (req, res) => {
  const { budget, region } = req.query;
  
  if (pool) {
    try {
      let query = 'SELECT * FROM places WHERE 1=1';
      const params: any[] = [];
      
      if (budget) {
        query += ' AND budget_level = ?';
        params.push(budget);
      }
      
      if (region && region !== 'Any') {
        query += ' AND region = ?';
        params.push(region);
      }
      
      const [rows]: any = await pool.query(query, params);
      const places = rows.map((row: any) => ({
        id: row.id,
        name: row.name,
        description: row.description,
        imageUrl: row.image_url,
        budgetLevel: row.budget_level,
        category: row.category,
        region: row.region
      }));
      res.json(places);
    } catch (err) {
      console.error('Database query error:', err);
      res.status(500).json({ error: 'Failed to fetch places from database' });
    }
  } else {
    // Fallback to mock data if no DB is configured
    let places = Object.values(MOCK_PLACES);
    if (budget) places = places.filter(p => p.budgetLevel === budget);
    if (region && region !== 'Any') places = places.filter(p => p.region === region);
    res.json(places);
  }
});

app.post('/api/users', async (req, res) => {
  const { name, email, budget_preference } = req.body;
  if (!email) return res.status(400).json({ error: 'Email is required' });
  
  if (pool) {
    try {
      await pool.query(
        'INSERT INTO users (name, email, budget_preference) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE name = ?, budget_preference = ?',
        [name, email, budget_preference, name, budget_preference]
      );
      res.json({ success: true, message: 'User saved successfully' });
    } catch (err) {
      console.error('Database insert error:', err);
      res.status(500).json({ error: 'Failed to save user' });
    }
  } else {
    res.json({ success: true, message: 'Mock user saved successfully' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
