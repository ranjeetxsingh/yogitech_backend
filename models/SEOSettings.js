const mongoose = require('mongoose');

const seoSettingsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  metaDescription: {
    type: String,
    required: true,
  },
  keywords: {
    type: [String],
    required: true,
  },
  ogImage: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

const SEOSettings = mongoose.model('SEOSettings', seoSettingsSchema);
module.exports = SEOSettings;
