import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import path from 'path';
import posts from './routes/post.ts';
import authRoutes from './routes/auth.ts';
import userRoutes from './routes/user.ts';

// Kept apart from index.ts so tests can use the app without starting a server
const app = express();
const clientBuild = path.resolve(import.meta.dirname, '../client/build');

app.use(helmet());
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/posts', posts);
app.use('/api/v1/user', userRoutes);

// Static
app.use(express.static(clientBuild));
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(clientBuild, 'index.html'));
});

export default app;
