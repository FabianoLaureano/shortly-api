import { Router } from 'express';
import authRoute from './auth.routes.ts';

const router = Router();

router.get('/', (req, res) => {
  res.status(200).json({
    message: 'Server is running',
    status: 'OK',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoute);

export default router;
