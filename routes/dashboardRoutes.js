const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const controller = require('../controllers/dashboardController');

router.get('/summary', auth, controller.getSummary);
router.get('/category', auth, controller.getCategoryWise);
router.get('/monthly', auth, controller.getMonthlyTrends);

module.exports = router;