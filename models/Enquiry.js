const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
  },
  serviceInterest: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['new', 'contacted', 'resolved'],
    default: 'new',
  },
  date: {
      type: Date,
      default: Date.now
  }
}, {
  timestamps: true,
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);
module.exports = Enquiry;
