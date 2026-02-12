const VisitorStat = require('../models/VisitorStat');

// @desc    Get visitor stats
// @route   GET /api/stats
// @access  Private/Admin
const getStats = async (req, res) => {
  // Check if stats exist, if not seed some mock data for now or return empty
  const count = await VisitorStat.countDocuments();
  
  if (count === 0) {
      // Seed logic (optional, for demo purposes matching mockBackend)
      const today = new Date();
      const stats = Array.from({ length: 7 }).map((_, i) => {
        const d = new Date(today);
        d.setDate(d.getDate() - (6 - i));
        return {
          date: d.toLocaleDateString('en-NZ', { weekday: 'short' }),
          visitors: Math.floor(Math.random() * 100) + 20,
          pageViews: Math.floor(Math.random() * 300) + 50
        };
      });
      await VisitorStat.insertMany(stats);
  }

  const stats = await VisitorStat.find({});
  res.json(stats);
};

module.exports = { getStats };
