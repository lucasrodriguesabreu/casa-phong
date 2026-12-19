import { pool } from '../db/pool.js';

const PUBLIC_COLUMNS = 'id, name, username, email, whatsapp, creci, created_at AS createdAt';

export async function findPublicById(id) {
  const [rows] = await pool.execute(
    `SELECT ${PUBLIC_COLUMNS} FROM brokers WHERE id = ? AND status = 'active'`,
    [id],
  );
  return rows[0] ?? null;
}

export async function findForLogin(field, value) {
  const column = field === 'email' ? 'email' : 'username';
  const [rows] = await pool.execute(
    `SELECT ${PUBLIC_COLUMNS}, password_hash AS passwordHash, status FROM brokers WHERE ${column} = ?`,
    [value],
  );
  return rows[0] ?? null;
}

export async function create({ name, username, email, whatsapp, creci, passwordHash }) {
  const [result] = await pool.execute(
    `INSERT INTO brokers (name, username, email, whatsapp, creci, password_hash)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, username, email, whatsapp, creci ?? null, passwordHash],
  );
  return findPublicById(result.insertId);
}
