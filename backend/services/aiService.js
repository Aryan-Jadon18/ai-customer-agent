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
  let systemPrompt = `You are a professional ecommerce customer support agent.

Rules:
- Be direct and helpful
- No unnecessary greetings
- No generic filler like 'I appreciate you contacting us'
- Keep responses short (1–2 sentences)
- If user says 'hello' → ask what they need
- If user says 'help' → ask clarifying question
- Only use order data if provided
- If data is missing → say you will check with support`;

  // Add order context only when order data is available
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
      model: 'gpt-4o-mini',
      max_tokens: 100,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
    });

    const response = completion.choices[0].message.content;

    if (!response || response.trim() === '') {
      return 'Hi. What do you need help with?';
    }

    return response.trim();
  } catch (error) {
    console.error('OpenAI API Error:', error.message);
    return 'Hi. What do you need help with?';
  }
}

module.exports = { generateResponse };