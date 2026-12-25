import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
  name: { type: String, required: true, maxlength: 50 },
  secondary: { type: String, maxlength: 100 },
  type: { type: String, maxlength: 50 },
  level: { type: String, maxlength: 10 },
  emoji: { type: String, required: true, maxlength: 20 },
});

export default mongoose.model('Post', postSchema);
