/**
 * Order service for handling order-related operations
 */

/**
 * Get order details for a specific order ID and customer email
 * @param {string} orderId - The order ID to look up
 * @param {string} email - The customer's email
 * @returns {object} Order details object
 */
function getOrderDetails(orderId, email) {
  // Mock order data - in production, this would query a real database
  return {
    orderId: orderId || "AUTO_LOOKUP",
    status: "Shipped",
    deliveryDate: "2 days",
    trackingLink: "https://tracking.example.com"
  };
}

module.exports = { getOrderDetails };