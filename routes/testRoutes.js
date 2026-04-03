const router = require('express').Router();
const auth = require('../middleware/authMiddleware');

// Protected route
router.get('/protected', auth, (req, res) => {
  res.json({
    message: "You accessed protected route",
    user: req.user
  });
});

module.exports = router;