const handleChat = (req, res) => {
  const { storeId, message, customer } = req.body;

  // Dummy response
  const reply = {
    reply: "This is a test AI response"
  };

  res.json(reply);
};

module.exports = {
  handleChat
};