import { pgTable, integer, text, timestamp, varchar, pgEnum } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const user = pgTable('user', {
	id: text('id').primaryKey(),
	age: integer('age'),
	username: text('username').notNull().unique(),
	passwordHash: text('password_hash').notNull()
});

export const session = pgTable('session', {
	id: text('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => user.id),
	expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export const taskStatusEmum = pgEnum("task_status", ['active', 'in_progress', 'done']);

// 建表: tasks
export const tasks = pgTable('tasks', {
  id: varchar('id', { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
  title: varchar('title', {length: 255}).notNull().unique(),
  description: varchar('description'),
  status: taskStatusEmum('status').default('active').notNull(),
  priority: integer('priority').default(2),
  dueAt: timestamp('due_at', { withTimezone: true }),
  createAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updateAt: timestamp('updated_at', { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date()),
})

export type Session = typeof session.$inferSelect;

export type User = typeof user.$inferSelect;

export type Task = typeof tasks.$inferSelect;
