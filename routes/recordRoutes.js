const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const controller = require('../controllers/recordController');

// CREATE (Admin only)
router.post('/', auth, role('ADMIN'), controller.createRecord);

// READ (All logged users)
router.get('/', auth, controller.getRecords);

// UPDATE (Admin only)
router.put('/:id', auth, role('ADMIN'), controller.updateRecord);

// DELETE (Admin only)
router.delete('/:id', auth, role('ADMIN'), controller.deleteRecord);

module.exports = router;