const axios = require('axios');
const { upsertStore } = require('../models/dbModels');

// Step 1: Redirect merchant to Shopify OAuth consent screen
async function startOAuth(req, res) {
  const { shop } = req.query;

  if (!shop) {
    return res.status(400).json({ error: 'Missing shop parameter' });
  }

  const redirectUrl =
    `https://${shop}/admin/oauth/authorize` +
    `?client_id=${process.env.SHOPIFY_API_KEY}` +
    `&scope=${process.env.SHOPIFY_SCOPES}` +
    `&redirect_uri=${process.env.SHOPIFY_REDIRECT_URI}`;

  res.redirect(redirectUrl);
}

// Step 2: Exchange code for access token and store it
async function handleCallback(req, res) {
  const { shop, code } = req.query;

  if (!shop || !code) {
    return res.status(400).json({ error: 'Missing shop or code' });
  }

  try {
    const response = await axios.post(
      `https://${shop}/admin/oauth/access_token`,
      {
        client_id: process.env.SHOPIFY_API_KEY,
        client_secret: process.env.SHOPIFY_API_SECRET,
        code,
      }
    );

    const accessToken = response.data.access_token;

    // Use shop domain as storeId
    await upsertStore(shop, shop, accessToken);

    res.json({ success: true, shop });
  } catch (error) {
    console.error('OAuth callback error:', error.message);
    res.status(500).json({ error: 'Failed to complete OAuth' });
  }
}

module.exports = { startOAuth, handleCallback };
