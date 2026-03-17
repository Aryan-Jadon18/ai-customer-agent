const { generateResponse } = require('../services/aiService');
const { getConversationId, createConversation, saveMessage } = require('../models/dbModels');
const { getOrderDetails } = require('../services/orderService');

const handleChat = async (req, res) => {
  try {
    const { storeId, message, customer } = req.body;

    let conversationId = await getConversationId(storeId, customer.email);
    if (!conversationId) {
      conversationId = await createConversation(storeId, customer.email, customer.name);
    }

    await saveMessage(conversationId, 'user', message);

    // Check if message contains order-related keywords
    const lowerMessage = message.toLowerCase();
    let orderDetails = null;
    if (lowerMessage.includes('order') || lowerMessage.includes('tracking') || lowerMessage.includes('delivery')) {
      orderDetails = getOrderDetails(customer.email);
    }

    const replyText = await generateResponse(message, orderDetails);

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