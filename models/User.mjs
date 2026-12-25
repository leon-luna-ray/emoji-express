import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const DEFAULT_FAVORITES = [
  'calm',
  'happy',
  'excited',
  'tired',
  'stressed',
  'anxious',
];

const userSchema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // Names of the moods shown first when logging
  favorites: { type: [String], default: () => [...DEFAULT_FAVORITES] },
});

export default model('User', userSchema);
