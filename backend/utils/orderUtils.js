/**
 * Utility functions for order-related operations
 */

/**
 * Extract order information from a customer message
 * @param {string} message - The customer's message
 * @param {string} customerEmail - The customer's email
 * @returns {object} Order information object
 */
function extractOrderInfo(message, customerEmail) {
  const lowerMessage = message.toLowerCase();

  // Keywords that indicate order-related queries
  const orderKeywords = ["order", "track", "tracking", "delivery", "shipment", "status"];

  // Check if message contains any order-related keywords
  const isOrderQuery = orderKeywords.some(keyword => lowerMessage.includes(keyword));

  // Extract order ID - look for numbers in the message
  const orderIdMatch = message.match(/\b\d{4,}\b/); // Match 4+ digit numbers
  const orderId = orderIdMatch ? orderIdMatch[0] : null;

  return {
    isOrderQuery,
    orderId,
    email: customerEmail
  };
}

module.exports = {
  extractOrderInfo
};