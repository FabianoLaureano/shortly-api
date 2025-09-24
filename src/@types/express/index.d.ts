import type { InferSelectModel } from 'drizzle-orm';
import type { users } from '../../models/user.model';

declare global {
  namespace Express {
    interface Request {
      user?: InferSelectModel<typeof users>;
    }
  }
}
