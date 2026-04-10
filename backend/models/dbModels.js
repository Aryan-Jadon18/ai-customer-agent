const pool = require('../config/db');

// Creates stores table if it doesn't already exist
async function ensureStoresTable() {
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS stores (
      id INT AUTO_INCREMENT PRIMARY KEY,
      storeId VARCHAR(255) NOT NULL UNIQUE,
      shop VARCHAR(255) NOT NULL,
      accessToken VARCHAR(255) NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

async function upsertStore(storeId, shop, accessToken) {
  await pool.execute(
    `INSERT INTO stores (storeId, shop, accessToken)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE shop = VALUES(shop), accessToken = VALUES(accessToken)`,
    [storeId, shop, accessToken]
  );
}

async function getStoreById(storeId) {
  const [rows] = await pool.execute(
    'SELECT shop, accessToken FROM stores WHERE storeId = ?',
    [storeId]
  );
  return rows.length > 0 ? rows[0] : null;
}

async function createConversation(storeId, customerEmail, customerName) {
  const [result] = await pool.execute(
    'INSERT INTO conversations (storeId, customerEmail, customerName) VALUES (?, ?, ?)',
    [storeId, customerEmail, customerName]
  );
  return result.insertId;
}

async function getConversationId(storeId, customerEmail) {
  const [rows] = await pool.execute(
    'SELECT id FROM conversations WHERE storeId = ? AND customerEmail = ?',
    [storeId, customerEmail]
  );
  return rows.length > 0 ? rows[0].id : null;
}

async function saveMessage(conversationId, role, content) {
  await pool.execute(
    'INSERT INTO messages (conversationId, role, content) VALUES (?, ?, ?)',
    [conversationId, role, content]
  );
}

module.exports = {
  ensureStoresTable,
  upsertStore,
  getStoreById,
  createConversation,
  getConversationId,
  saveMessage
};