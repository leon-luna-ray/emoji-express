import express from 'express';
import User from '../models/User.ts';
import authMiddleware from '../middleware/authMiddleware.ts';
import { postWriteLimiter } from '../middleware/rateLimits.ts';

const router = express.Router();

const MAX_FAVORITES = 60;
const MAX_NAME_LENGTH = 50; // same as a post's name

const isMoodName = (value: unknown): value is string =>
  typeof value === 'string' &&
  value.length > 0 &&
  value.length <= MAX_NAME_LENGTH;

// The user always comes from the verified token, never from the request.
router.use(authMiddleware);

router.get('/favorites', async (req, res) => {
  try {
    const user = await User.findById(req.userData.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json({ favorites: user.favorites });
  } catch (error) {
    console.error('Error fetching favorites:', error);
    res.status(500).json({ error: 'Could not fetch favorites' });
  }
});

router.put('/favorites', postWriteLimiter, async (req, res) => {
  try {
    const { favorites } = req.body ?? {};

    if (
      !Array.isArray(favorites) ||
      favorites.length > MAX_FAVORITES ||
      !favorites.every(isMoodName)
    ) {
      return res.status(400).json({ error: 'Invalid favorites' });
    }

    const user = await User.findByIdAndUpdate(
      req.userData.userId,
      { $set: { favorites: [...new Set(favorites)] } },
      { returnDocument: 'after' }
    );
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.json({ favorites: user.favorites });
  } catch (error) {
    console.error('Error saving favorites:', error);
    res.status(500).json({ error: 'Could not save favorites' });
  }
});

export default router;
