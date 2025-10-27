import type { Request, Response, NextFunction } from 'express';
import { redirectLink } from '../services/redirect.service.ts';
import { links } from '../models/link.model.ts';
import { users } from '../models/user.model.ts';
import { db } from '../config/database.ts';
import { eq } from 'drizzle-orm';

export const goToRedirect = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { backhalf } = req.params;
  try {
    const link = await redirectLink(backhalf);

    link.total_visit_count = (link.total_visit_count ?? 0) + 1;

    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, link.creator))
      .limit(1);

    if (!user || user.length === 0) {
      return;
    }

    user[0].total_visit_count = (user[0].total_visit_count ?? 0) + 1;

    await db
      .update(users)
      .set({ total_visit_count: user[0].total_visit_count })
      .where(eq(users.id, user[0].id));
    await db
      .update(links)
      .set({ total_visit_count: link.total_visit_count })
      .where(eq(links.id, link.id));

    res.redirect(link.destination);
  } catch (e) {
    console.error('Error during redirection', e);
    next(e);
  }
};
