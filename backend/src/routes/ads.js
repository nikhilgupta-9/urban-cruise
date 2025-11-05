const express = require('express');
const router = express.Router();
const { fetchMetaAds, fetchGoogleAds } = require('../controllers/adsController');

router.get('/meta', fetchMetaAds);
router.get('google', fetchGoogleAds);

module.exports = router;
