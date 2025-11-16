
const express = require('express');
const router = express.Router();
const {
  createPost,
  deletePost,
  likePost,
  commentPost,
} = require('../controllers/posts');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, createPost);
router.delete('/:id', authMiddleware, deletePost);
router.put('/:id/like', authMiddleware, likePost);
router.post('/:id/comment', authMiddleware, commentPost);

module.exports = router;
