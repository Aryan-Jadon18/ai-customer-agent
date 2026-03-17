const { generateResponse } = require('../services/aiService');
const { getConversationId, createConversation, saveMessage } = require('../models/dbModels');

const handleChat = async (req, res) => {
  try {
    const { storeId, message, customer } = req.body;

    let conversationId = await getConversationId(storeId, customer.email);
    if (!conversationId) {
      conversationId = await createConversation(storeId, customer.email, customer.name);
    }

    await saveMessage(conversationId, 'user', message);

    const replyText = await generateResponse(message);

    await saveMessage(conversationId, 'assistant', replyText);

    const reply = {
      reply: replyText
    };

    res.json(reply);
  } catch (error) {
    console.error('Error in handleChat:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  handleChat
};