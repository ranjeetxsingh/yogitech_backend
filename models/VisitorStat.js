const mongoose = require('mongoose');

const visitorStatSchema = new mongoose.Schema({
  date: {
    type: String, // Storing as 'Mon', 'Tue' or actual date string depending on requirement
    required: true,
  },
  visitors: {
    type: Number,
    required: true,
  },
  pageViews: {
    type: Number,
    required: true,
  },
}, {
  timestamps: true,
});

const VisitorStat = mongoose.model('VisitorStat', visitorStatSchema);
module.exports = VisitorStat;
