import { db } from '../config/database.ts';
import { eq, desc } from 'drizzle-orm';
import type { CreateLinkSchemaType } from '../validations/links.validation.ts';
import { links } from '../models/link.model.ts';
import { userIdSchema } from '../validations/users.validation.ts';
import { z } from 'zod';

export const createLink = async ({
  title,
  destination,
  back_half,
  short_link,
  creator,
}: CreateLinkSchemaType) => {
  try {
    const existingLink = await db
      .select()
      .from(links)
      .where(eq(links.back_half, back_half))
      .limit(1);

    if (existingLink.length > 0) {
      throw new Error('Back half already exists');
    }

    const [newLink] = await db
      .insert(links)
      .values({
        title,
        destination,
        back_half,
        short_link,
        creator,
      })
      .returning({
        id: links.id,
        title: links.title,
        destination: links.destination,
        back_half: links.back_half,
        short_link: links.short_link,
        creator: links.creator,
        total_visit_count: links.total_visit_count,
        created_at: links.created_at,
      });

    console.log(`Link ${newLink.short_link} created successfully`);
    return newLink;
  } catch (e) {
    if (e instanceof Error) {
      // Add type guard
      console.error(`Error creating link: ${e.message}`);
    } else {
      console.error(`Error creating link: ${e}`);
    }
    throw e;
  }
};

export const getMyLinks = async (
  creator: z.infer<typeof userIdSchema>['id'],
) => {
  try {
    return await db
      .select({
        id: links.id,
        destination: links.destination,
        back_half: links.back_half,
        short_link: links.short_link,
        creator: links.creator,
        total_visit_count: links.total_visit_count,
        created_at: links.created_at,
      })
      .from(links)
      .where(eq(links.creator, creator))
      .orderBy(desc(links.created_at));
  } catch (e) {
    console.error('Error getting user links', e);
    throw e;
  }
};
