
const express = require('express');
const router = express.Router();
const {
  sendMessage,
  getMessages,
} = require('../controllers/chat');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, sendMessage);
router.get('/:id', authMiddleware, getMessages);

module.exports = router;
