const express = require('express');
const router = express.Router();
const { getSEO, updateSEO } = require('../controllers/seoController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getSEO).put(protect, admin, updateSEO);

module.exports = router;
