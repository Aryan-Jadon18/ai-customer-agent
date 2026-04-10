const express = require('express');
const router = express.Router();
const { startOAuth, handleCallback } = require('../controllers/authController');

router.get('/shopify', startOAuth);
router.get('/callback', handleCallback);

module.exports = router;
