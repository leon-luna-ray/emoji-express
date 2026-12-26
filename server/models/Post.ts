import mongoose from 'mongoose';

const POST_TAGS = [
  'work',
  'sleep',
  'friends',
  'family',
  'exercise',
  'food',
];

const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  name: { type: String, required: true, maxlength: 50 },
  secondary: { type: String, maxlength: 100 },
  type: { type: String, maxlength: 50 },
  // Fixed per emoji. How strongly the user felt it is `intensity`.
  level: { type: String, maxlength: 10 },
  emoji: { type: String, required: true, maxlength: 20 },
  // Optional details, added after the mood is saved
  intensity: {
    type: Number,
    min: 1,
    max: 5,
    validate: (value: number | null | undefined) => value == null || Number.isInteger(value),
  },
  note: { type: String, maxlength: 280 },
  tags: [{ type: String, enum: POST_TAGS }],
});

export default mongoose.model('Post', postSchema);
