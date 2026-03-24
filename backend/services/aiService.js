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
  let systemPrompt = `You are a professional ecommerce support agent.

Rules:
- Be direct and helpful
- No unnecessary greetings
- No generic filler like 'I appreciate you contacting us'
- Answer based on user intent
- If user says 'hello' → respond briefly and ask what they need
- If user asks for help → ask a specific follow-up question

Keep responses short and useful.`;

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

    const response = completion.choices[0].message.content;

    // Only use fallback if response is empty
    if (!response || response.trim() === '') {
      return 'I apologize, but I couldn\'t generate a response. Please try rephrasing your question.';
    }

    return response;
  } catch (error) {
    console.error('OpenAI API Error:', error.message);

    // Use fallback only when OpenAI fails
    if (orderData) {
      return `Your order ${orderData.orderId} is ${orderData.status} and will be delivered in ${orderData.deliveryDate}. You can track it here: ${orderData.trackingLink}`;
    } else {
      return 'I apologize, but I\'m having trouble processing your request right now. Please try again in a moment.';
    }
  }
}

module.exports = { generateResponse };