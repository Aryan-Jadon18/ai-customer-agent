const axios = require('axios');
const { getStoreById } = require('../models/dbModels');

/**
 * Fetch real order data from Shopify API
 * @param {string} orderId - Order ID or name from customer message
 * @param {string} email - Customer email
 * @param {string} storeId - Store identifier (shop domain)
 * @returns {object|null} Structured order data or null if not found
 */
async function getOrderDetails(orderId, email, storeId) {
  // Look up store credentials from DB
  const store = await getStoreById(storeId);

  if (!store) {
    console.error(`No store found for storeId: ${storeId}`);
    return null;
  }

  const { shop, accessToken } = store;

  try {
    const response = await axios.get(
      `https://${shop}/admin/api/2023-10/orders.json`,
      {
        headers: { 'X-Shopify-Access-Token': accessToken },
        params: {
          status: 'any',
          limit: 50,
        },
      }
    );

    const orders = response.data.orders;

    // Match by order name (#1234), order id, or customer email
    const order = orders.find((o) => {
      const matchesId =
        String(o.id) === String(orderId) ||
        o.name === `#${orderId}` ||
        o.name === String(orderId);
      const matchesEmail =
        email && o.email && o.email.toLowerCase() === email.toLowerCase();
      return matchesId || matchesEmail;
    });

    if (!order) {
      return null;
    }

    // Extract tracking link from first fulfillment if available
    const fulfillment = order.fulfillments && order.fulfillments[0];
    const trackingLink =
      fulfillment && fulfillment.tracking_url
        ? fulfillment.tracking_url
        : null;

    return {
      orderId: order.name || order.id,
      status: order.fulfillment_status || order.financial_status || 'processing',
      deliveryDate: '2–5 business days', // Shopify basic plan doesn't expose estimated delivery
      trackingLink,
    };
  } catch (error) {
    console.error('Shopify API error:', error.message);
    return null;
  }
}

module.exports = { getOrderDetails };
