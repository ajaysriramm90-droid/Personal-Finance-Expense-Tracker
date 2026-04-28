import { Request, Response, NextFunction } from 'express';
import { verify, Secret } from 'jsonwebtoken';

const secret: Secret = process.env.SECRET_TOKEN as string;

interface AuthUser {
  _id: string;
  role?: string;
}

export interface AuthRequest extends Request {
  user?: AuthUser;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    res.status(401).json({ message: 'Authentication required' });
    return;
  }

  try {
    const decoded = verify(token, secret) as { user: AuthUser };
    req.user = decoded.user;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
    return;
  }
};
