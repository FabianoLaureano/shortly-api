import express from 'express';
import { authenticateToken } from '../middlewares/auth.middleware.ts';
import {
  createShortLink,
  fetchUserLinks,
} from '../controllers/links.controller.ts';

const router = express.Router();

router.post('/generate', authenticateToken, createShortLink);

router.get('/my-links', authenticateToken, fetchUserLinks);

export default router;
