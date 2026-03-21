const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generate an AI response for customer support
 * @param {string} message - The customer's message
 * @param {object} orderData - Order details if available
 * @returns {string} AI-generated response
 */
async function generateResponse(message, orderData = null) {
  // Fallback responses for demo purposes
  const fallbackResponses = [
    "Thank you for your message. I'm here to help with your order.",
    "I understand you're looking for assistance. How can I help you today?",
    "Thanks for reaching out. I'm processing your request.",
    "I appreciate you contacting us. Let me assist you with that.",
    "Hello! I'm here to help. What can I do for you today?"
  ];

  let systemPrompt = `You are a professional ecommerce customer support agent.

Instructions:
- Be concise and direct
- Do NOT greet unnecessarily
- Do NOT hallucinate information
- If data is missing, say you will check with support
- Give direct answers only
- Be helpful and professional`;

  // Add order context if available
  if (orderData) {
    systemPrompt += `

Order Information:
- Order ID: ${orderData.orderId}
- Status: ${orderData.status}
- Delivery: ${orderData.deliveryDate}
- Tracking: ${orderData.trackingLink}`;
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI API Error:', error.message);

    // Return contextual fallback response
    let fallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];

    if (orderData) {
      fallback = `Your order ${orderData.orderId} is ${orderData.status} and will be delivered in ${orderData.deliveryDate}. You can track it here: ${orderData.trackingLink}`;
    }

    return fallback;
  }
}

module.exports = { generateResponse };