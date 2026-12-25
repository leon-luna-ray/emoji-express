import express from 'express';
import Post from '../models/Post.ts';
import authMiddleware from '../middleware/authMiddleware.ts';
import { postWriteLimiter } from '../middleware/rateLimits.ts';

interface DetailChanges {
  intensity?: number | null;
  note?: string;
  tags?: string[];
}

const hasName = (error: unknown, name: string) =>
  error instanceof Error && error.name === name;

const router = express.Router();

// Returns the details in the request, or null if there are none or one has the
// wrong type. The model checks their values. A null intensity clears it.
const getDetailChanges = ({
  intensity,
  note,
  tags,
}: Record<string, unknown>): DetailChanges | null => {
  const changes: DetailChanges = {};

  if (intensity !== undefined) {
    if (intensity !== null && typeof intensity !== 'number') return null;
    changes.intensity = intensity;
  }
  if (note !== undefined) {
    if (typeof note !== 'string') return null;
    changes.note = note;
  }
  if (tags !== undefined) {
    if (!Array.isArray(tags)) return null;
    if (!tags.every((tag) => typeof tag === 'string')) return null;
    changes.tags = [...new Set(tags)];
  }

  return Object.keys(changes).length ? changes : null;
};

// The user always comes from the verified token, never from the request.
router.use(authMiddleware);

// GET
router.get('/', async (req, res) => {
  try {
    const { userId } = req.userData;

    const posts = await Post.find({ userId }).sort({ createdAt: -1 });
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
    if (hasName(error, 'ValidationError')) {
      return res.status(400).json({ error: 'Invalid post' });
    }
    console.error('Error creating post:', error);
    res.status(500).json({ error: 'Could not create the post' });
  }
});

// PATCH
// Only the optional details can change. The mood itself can't.
router.patch('/:id', postWriteLimiter, async (req, res) => {
  try {
    const changes = getDetailChanges(req.body ?? {});
    if (!changes) return res.status(400).json({ error: 'Invalid post' });

    const post = await Post.findOne({
      _id: req.params.id,
      userId: req.userData.userId,
    });

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    post.set(changes);
    await post.save();
    res.json(post);
  } catch (error) {
    if (hasName(error, 'ValidationError')) {
      return res.status(400).json({ error: 'Invalid post' });
    }
    if (hasName(error, 'CastError')) {
      return res.status(404).json({ error: 'Post not found' });
    }
    console.error('Error updating post:', error);
    res.status(500).json({ error: 'Could not update the post' });
  }
});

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
