import { z } from 'zod';

export const linkIdSchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/, 'ID must be a valid number')
    .transform(Number)
    .refine((val) => val > 0, 'ID must be a positive number'),
});

export const createLinkSchema = z.object({
  title: z.string().min(1).max(255),
  destination: z.string().url('Invalid URL format').max(255),
  back_half: z.string().nonempty().max(255),
  short_link: z.string().min(1).max(255),
  creator: z.number().int().positive(),
});

export type CreateLinkSchemaType = z.infer<typeof createLinkSchema>;
