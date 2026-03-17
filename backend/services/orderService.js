const getOrderDetails = (customerEmail) => {
  // Mock order data - in real implementation, this would query the database
  return {
    orderId: "1234",
    status: "Shipped",
    delivery: "2 days"
  };
};

module.exports = { getOrderDetails };