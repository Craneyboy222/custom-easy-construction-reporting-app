import pool from './database';

export async function seedDatabase() {
  const client = await pool.connect();
  try {
    await client.query('INSERT INTO Users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)', ['Admin User', 'admin@example.com', 'hashedpassword', 'admin']);
    // Add more seeding logic as needed
  } finally {
    client.release();
  }
}