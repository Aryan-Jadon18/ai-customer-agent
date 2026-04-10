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

    let replyText;

    if (orderInfo.isOrderQuery) {
      if (orderInfo.orderId) {
        // Order query with ID — fetch real Shopify data and let AI respond
        const orderData = await getOrderDetails(orderInfo.orderId, orderInfo.email, storeId);

        if (!orderData) {
          replyText = "I couldn't find your order. Please check your order ID or email.";
        } else {
          replyText = await generateResponse(message, orderData);
        }
      } else {
        // Order query without ID — skip AI, ask for order ID directly
        replyText = 'Please share your order ID or the email used for the order so I can check.';
      }
    } else {
      // Non-order query — call AI normally
      replyText = await generateResponse(message, null);
    }

    // Step 4: Save AI response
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