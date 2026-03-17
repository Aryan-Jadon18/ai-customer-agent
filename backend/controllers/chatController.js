const { generateResponse } = require('../services/aiService');

const handleChat = async (req, res) => {
  try {
    const { storeId, message, customer } = req.body;

    const replyText = await generateResponse(message);

    const reply = {
      reply: replyText
    };

    res.json(reply);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  handleChat
};