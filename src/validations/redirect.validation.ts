import { z } from 'zod';

export const redirectParamsSchema = z.object({
  backHalf: z.string(),
});
