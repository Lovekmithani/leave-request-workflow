import { Response, NextFunction } from 'express';
import { verifyToken } from '../config/authentication';
import { CustomRequest } from '../types/types';

export const Role =
  (roles: string[] = []) =>
  (req: CustomRequest, res: Response, next: NextFunction) => {
    const token = req.headers['authorization'];

    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const user = verifyToken(token);
    if (!user) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }

    req.user = user;

    if (roles.length > 0 && !roles.includes(user.role)) {
      return res.status(403).json({ message: `Forbidden: Role '${user.role}' not allowed` });
    }

    next();
  };
