const pool = require('../config/db');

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
  createConversation,
  getConversationId,
  saveMessage
};