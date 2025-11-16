
const express = require('express');
const router = express.Router();
const {
  createReel,
  deleteReel,
  likeReel,
  commentReel,
} = require('../controllers/reels');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, createReel);
router.delete('/:id', authMiddleware, deleteReel);
router.put('/:id/like', authMiddleware, likeReel);
router.post('/:id/comment', authMiddleware, commentReel);

module.exports = router;
