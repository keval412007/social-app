
const Reel = require('../models/Reel');

const createReel = async (req, res) => {
  const { video, caption } = req.body;

  try {
    const reel = await Reel.create({
      user: req.user._id,
      video,
      caption,
    });

    res.status(201).json(reel);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteReel = async (req, res) => {
  try {
    const reel = await Reel.findById(req.params.id);

    if (reel.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await reel.remove();
    res.json({ message: 'Reel removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const likeReel = async (req, res) => {
  try {
    const reel = await Reel.findById(req.params.id);

    if (reel.likes.includes(req.user._id)) {
      reel.likes = reel.likes.filter(
        (id) => id.toString() !== req.user._id.toString()
      );
    } else {
      reel.likes.push(req.user._id);
    }

    await reel.save();
    res.json(reel.likes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const commentReel = async (req, res) => {
  const { text } = req.body;

  try {
    const reel = await Reel.findById(req.params.id);

    const comment = {
      user: req.user._id,
      text,
    };

    reel.comments.push(comment);

    await reel.save();
    res.status(201).json(reel.comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReel,
  deleteReel,
  likeReel,
  commentReel,
};
