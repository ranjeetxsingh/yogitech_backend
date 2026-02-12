const SEOSettings = require('../models/SEOSettings');

const INITIAL_SEO = {
  title: 'YogiTech IT Solutions',
  metaDescription: 'Expert IT support, web development, and digital marketing services.',
  keywords: ['IT Support', 'Web Development', 'Digital Marketing'],
  ogImage: '/og-image.jpg'
};

// @desc    Get SEO settings
// @route   GET /api/seo
// @access  Public
const getSEO = async (req, res) => {
  let seo = await SEOSettings.findOne();
  
  if (!seo) {
    seo = new SEOSettings(INITIAL_SEO);
    await seo.save();
  }
  
  res.json(seo);
};

// @desc    Update SEO settings
// @route   PUT /api/seo
// @access  Private/Admin
const updateSEO = async (req, res) => {
  const { title, metaDescription, keywords, ogImage } = req.body;
  
  let seo = await SEOSettings.findOne();
  
  if (seo) {
    seo.title = title || seo.title;
    seo.metaDescription = metaDescription || seo.metaDescription;
    seo.keywords = keywords || seo.keywords;
    seo.ogImage = ogImage || seo.ogImage;
    
    const updatedSEO = await seo.save();
    res.json(updatedSEO);
  } else {
    // Should not happen if getSEO is called first, but handle it
     const newSEO = new SEOSettings({
         title, metaDescription, keywords, ogImage
     });
     await newSEO.save();
     res.json(newSEO);
  }
};

module.exports = { getSEO, updateSEO };
