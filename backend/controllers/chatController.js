const { generateResponse } = require('../services/aiService');
const { getConversationId, createConversation, saveMessage } = require('../models/dbModels');
const { getOrderDetails } = require('../services/orderService');
const { extractOrderInfo } = require('../utils/orderUtils');

/**
 * Handle chat messages from customers
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const handleChat = async (req, res) => {
  try {
    const { storeId, message, customer } = req.body;

    // Step 1: Get or create conversation
    let conversationId = await getConversationId(storeId, customer.email);
    if (!conversationId) {
      conversationId = await createConversation(storeId, customer.email, customer.name);
    }

    // Step 2: Save user message
    await saveMessage(conversationId, 'user', message);

    // Step 3: Extract order information from message
    const orderInfo = extractOrderInfo(message, customer.email);

    let orderData = null;

    // Step 4: If it's an order query, get order details
    if (orderInfo.isOrderQuery) {
      try {
        orderData = getOrderDetails(orderInfo.orderId, orderInfo.email);
      } catch (error) {
        console.error('Error fetching order details:', error);
        // Continue without order data - will use fallback response
      }
    }

    // Step 5: Generate AI response with order context (only if order query)
    const replyText = await generateResponse(message, orderData);

    // Step 6: Save AI response
    await saveMessage(conversationId, 'assistant', replyText);

    // Step 7: Return response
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