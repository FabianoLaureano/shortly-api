import {
  pgTable,
  serial,
  varchar,
  timestamp,
  integer,
} from 'drizzle-orm/pg-core';
import { users } from './user.model.ts';

export const links = pgTable('links', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  destination: varchar('destination', { length: 255 }).notNull(),
  back_half: varchar('back_half', { length: 255 }).unique(),
  short_link: varchar('short_link', { length: 255 }).notNull(),
  creator: serial('creator')
    .notNull()
    .references(() => users.id),
  total_visit_count: integer('total_visit_count').default(0),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});
