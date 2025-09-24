import { jwttoken } from '../utils/jwt.ts';
import type { Request, Response, NextFunction } from 'express';
import type { InferSelectModel } from 'drizzle-orm';
import type { users } from '../models/user.model';

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        error: 'Authentication required',
        message: 'No access token provided',
      });
    }

    const decoded: InferSelectModel<typeof users> = jwttoken.verify(
      token,
    ) as InferSelectModel<typeof users>;
    req.user = decoded;

    console.log(`User authenticated: ${decoded.email} (${decoded.role})`);
    next();
  } catch (e) {
    console.error('Authentication error:', e);

    if (e instanceof Error && e.message === 'Failed to authenticate token') {
      return res.status(401).json({
        error: 'Authentication failed',
        message: 'Invalid or expired token',
      });
    }

    return res.status(500).json({
      error: 'Internal server error',
      message: 'Error during authentication',
    });
  }
};

export const requireRole = (allowedRoles: ('user' | 'admin')[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Authentication required',
          message: 'User not authenticated',
        });
      }

      if (!allowedRoles.includes(req.user.role as 'user' | 'admin')) {
        console.warn(
          `Access denied for user ${req.user.email} with role ${req.user.role}. Required: ${allowedRoles.join(', ')}`,
        );
        return res.status(403).json({
          error: 'Access denied',
          message: 'Insufficient permissions',
        });
      }

      next();
    } catch (e) {
      if (e instanceof Error) {
        console.error('Role verification error:', e);
      } else {
        console.error('Role verification error:', e);
      }
      return res.status(500).json({
        error: 'Internal server error',
        message: 'Error during role verification',
      });
    }
  };
};
