const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateResponse(message, orderDetails = null) {
  let systemPrompt = 'You are an ecommerce support agent. Answer clearly.';

  if (orderDetails) {
    systemPrompt += ` Customer's order details: Order ID: ${orderDetails.orderId}, Status: ${orderDetails.status}, Delivery: ${orderDetails.delivery}.`;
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
    console.error('Error generating response:', error);
    throw new Error('Failed to generate AI response');
  }
}

module.exports = { generateResponse };