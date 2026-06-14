import jwt from 'jsonwebtoken';
import { MESSAGES, ResponseManager } from '../config/messages/indexMessages.js';

export const isAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return ResponseManager.error(res, 401, MESSAGES.AUTH.UNAUTHORIZED);
  }
  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next(); 
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return ResponseManager.error(res, 401, MESSAGES.AUTH.TOKEN_EXPIRED);
    }
    return ResponseManager.error(res, 401, MESSAGES.AUTH.UNAUTHORIZED, error.message);
  }
};