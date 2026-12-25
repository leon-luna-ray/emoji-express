import express from 'express';
import Post from '../models/Post.mjs';
import authMiddleware from '../middleware/authMiddleware.mjs';
import { postWriteLimiter } from '../middleware/rateLimits.mjs';

const router = express.Router();

// The user always comes from the verified token, never from the request.
router.use(authMiddleware);

// GET
router.get('/', async (req, res) => {
  try {
    const { userId } = req.userData;

    const posts = await Post.find({ userId });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch posts' });
  }
});

// router.get('/:id', async (req, res) => {
//   try {
//     const post = await Post.findById(req.params.id);
//     if (!post) return res.status(404).json({ error: 'Post not found' });
//     res.json(post);
//   } catch (error) {
//     res.status(500).json({ error: 'Could not fetch the post' });
//   }
// });

// POST
router.post('/', postWriteLimiter, async (req, res) => {
  try {
    const { name, secondary, type, level, emoji } = req.body ?? {};
    const newPost = new Post({
      name,
      secondary,
      type,
      level,
      emoji,
      userId: req.userData.userId,
    });
    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: 'Invalid post' });
    }
    console.error('Error creating post:', error);
    res.status(500).json({ error: 'Could not create the post' });
  }
});

// PATCH
// router.patch('/:id', async (req, res) => {
//   try {
//     const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//     });
//     if (!post) return res.status(404).json({ error: 'Post not found' });
//     res.json(post);
//   } catch (error) {
//     res.status(500).json({ error: 'Could not update the post' });
//   }
// });

// DELETE
router.delete('/:id', postWriteLimiter, async (req, res) => {
  try {
    const post = await Post.findOneAndDelete({
      _id: req.params.id,
      userId: req.userData.userId,
    });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ error: 'Could not delete the post' });
  }
});

export default router;
