import express from 'express';
import { json } from 'body-parser';
import cors from 'cors';
import { Pool } from 'pg';

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.use(json());
app.use(cors());

app.get('/api/users', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM Users');
  res.json(rows);
});

// Additional routes here...

export default app;
