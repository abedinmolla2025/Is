import { pgTable, text, integer, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User preferences and settings
export const userPreferences = pgTable("user_preferences", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().default("default"),
  city: text("city").notNull().default("London"),
  country: text("country").notNull().default("UK"),
  calculationMethod: integer("calculation_method").notNull().default(3), // Muslim World League
  latitude: text("latitude"),
  longitude: text("longitude"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Islamic names database
export const islamicNames = pgTable("islamic_names", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  nameArabic: text("name_arabic").notNull(),
  meaning: text("meaning").notNull(),
  gender: text("gender").notNull(), // 'boy', 'girl', 'unisex'
  origin: text("origin"),
  popularity: integer("popularity").default(0),
});

// Favorite names
export const favoriteNames = pgTable("favorite_names", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().default("default"),
  nameId: integer("name_id").notNull().references(() => islamicNames.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Tasbih counter history
export const tasbihHistory = pgTable("tasbih_history", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().default("default"),
  count: integer("count").notNull(),
  target: integer("target").notNull(),
  dhikrType: text("dhikr_type").notNull().default("SubhanAllah"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Schemas
export const insertUserPreferencesSchema = createInsertSchema(userPreferences).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertIslamicNameSchema = createInsertSchema(islamicNames).omit({
  id: true,
});

export const insertFavoriteNameSchema = createInsertSchema(favoriteNames).omit({
  id: true,
  createdAt: true,
});

export const insertTasbihHistorySchema = createInsertSchema(tasbihHistory).omit({
  id: true,
  createdAt: true,
});

// Types
export type UserPreferences = typeof userPreferences.$inferSelect;
export type InsertUserPreferences = z.infer<typeof insertUserPreferencesSchema>;

export type IslamicName = typeof islamicNames.$inferSelect;
export type InsertIslamicName = z.infer<typeof insertIslamicNameSchema>;

export type FavoriteName = typeof favoriteNames.$inferSelect;
export type InsertFavoriteName = z.infer<typeof insertFavoriteNameSchema>;

export type TasbihHistory = typeof tasbihHistory.$inferSelect;
export type InsertTasbihHistory = z.infer<typeof insertTasbihHistorySchema>;
