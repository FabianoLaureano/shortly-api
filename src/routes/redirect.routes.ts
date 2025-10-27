import { goToRedirect } from '../controllers/redirect.controller.ts';
import express from 'express';

const router = express.Router();

router.get('/:backhalf', goToRedirect);

export default router;
