const express = require('express');
const router = express.Router();
const { getEnquiries, createEnquiry } = require('../controllers/enquiryController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getEnquiries).post(createEnquiry);

module.exports = router;
