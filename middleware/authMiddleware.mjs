import jwt from 'jsonwebtoken';

export default (req, res, next) => {
  try {
    const decodedToken = jwt.verify(
      req.cookies.authToken,
      process.env.SECRET_KEY,
      { algorithms: ['HS256'] }
    );

    req.userData = { userId: decodedToken.userId, email: decodedToken.email };

    next();
  } catch (error) {
    return res.status(401).json({ error: 'Authentication failed' });
  }
};
