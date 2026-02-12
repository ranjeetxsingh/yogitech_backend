const Enquiry = require('../models/Enquiry');

// @desc    Get all enquiries
// @route   GET /api/enquiries
// @access  Private/Admin
const getEnquiries = async (req, res) => {
  const enquiries = await Enquiry.find({}).sort({ date: -1 });
  res.json(enquiries);
};

// @desc    Create new enquiry
// @route   POST /api/enquiries
// @access  Public
const createEnquiry = async (req, res) => {
  const { name, email, phone, serviceInterest, message } = req.body;

  const enquiry = new Enquiry({
    name,
    email,
    phone,
    serviceInterest,
    message,
    date: Date.now(),
    status: 'new'
  });

  const createdEnquiry = await enquiry.save();
  res.status(201).json(createdEnquiry);
};

module.exports = { getEnquiries, createEnquiry };
