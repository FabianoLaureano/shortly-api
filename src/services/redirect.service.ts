import { db } from '../config/database.ts';
import { eq } from 'drizzle-orm';
import { links } from '../models/link.model.ts';
import { redirectParamsSchema } from '../validations/redirect.validation.ts';
import { z } from 'zod';

export const redirectLink = async (
  backHalf: z.infer<typeof redirectParamsSchema>['backHalf'],
) => {
  const existingBackHalf = await db
    .select()
    .from(links)
    .where(eq(links.back_half, backHalf))
    .limit(1);

  if (existingBackHalf.length === 0 || !existingBackHalf) {
    throw new Error('Back half not found');
  }

  return existingBackHalf[0];
};
