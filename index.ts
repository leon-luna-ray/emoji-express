import { MONGODB_URI } from './env.ts';
import express from 'express';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import path from 'path';
import posts from './routes/post.ts';
import authRoutes from './routes/auth.ts';
import userRoutes from './routes/user.ts';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PORT = process.env.PORT || 8090;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      dbName: 'emoji_express',
    });
    console.log(`📀 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

app.use(helmet());
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/posts', posts);
app.use('/api/v1/user', userRoutes);

// Static
app.use(express.static('./client/build'));
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
});

app.listen(PORT, () => {
  connectDB();
  console.log(`📡 Server is running on port: ${PORT}`);
});
