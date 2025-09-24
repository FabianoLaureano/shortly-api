import {
  fetchAllUsers,
  fetchUserById,
  updateUserById,
  deleteUserById,
} from '../controllers/users.controller.ts';
import express from 'express';
import {
  authenticateToken,
  requireRole,
} from '../middlewares/auth.middleware.ts';

const router = express.Router();

router.get('/', fetchAllUsers);

router.get('/:id', authenticateToken, fetchUserById);

router.put('/:id', authenticateToken, updateUserById);

router.delete(
  '/:id',
  authenticateToken,
  requireRole(['admin']),
  deleteUserById,
);

export default router;
