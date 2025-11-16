
const express = require('express');
const router = express.Router();
const {
  getProfile,
  updateProfile,
} = require('../controllers/profile');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/:id', authMiddleware, getProfile);
router.put('/', authMiddleware, updateProfile);

module.exports = router;
