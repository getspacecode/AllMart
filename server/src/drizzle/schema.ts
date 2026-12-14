import { pgTable, uuid, text, timestamp, boolean } from 'drizzle-orm/pg-core';

export const Users = pgTable('users', {
  id: uuid('id').notNull().defaultRandom(),
  userId: uuid('user_id').notNull().defaultRandom().primaryKey(),
  username: text('username').notNull().unique(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull().unique(),
  phoneNumber: text('phone_number').notNull(),
  password: text('password').notNull(),
  links: text('links').array(),
  roles: text('roles'),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const Listing = pgTable('listing', {
  id: uuid('id').notNull().defaultRandom(),
  userId: uuid('user_id').notNull(),
  listingId: uuid('listing_id').primaryKey().notNull().defaultRandom(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  group: text('group').notNull(),
  images: text('images').notNull().array(),
  price: text('price').notNull(),
  description: text('description').notNull(),
  showPhoneNumber: boolean('show_phone_number').notNull().default(false),
  fullName: text('full_name').notNull(),
  phoneNumber: text('phone_number').notNull(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  discount: text('discount').default(''),
});

export const Promotion = pgTable('promotion', {
  id: uuid('id').notNull().defaultRandom(),
  userId: uuid('user_id').notNull(),
  listingId: uuid('listing_id').notNull().primaryKey(),
  type: text('type').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});
