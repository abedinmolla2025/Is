import { db } from "./db";
import type { 
  UserPreferences, 
  InsertUserPreferences,
  IslamicName,
  InsertIslamicName,
  FavoriteName,
  InsertFavoriteName,
  TasbihHistory,
  InsertTasbihHistory
} from "@shared/schema";
import { userPreferences, islamicNames, favoriteNames, tasbihHistory } from "@shared/schema";
import { eq, and, desc, ilike, or } from "drizzle-orm";

export interface IStorage {
  // User Preferences
  getUserPreferences(userId?: string): Promise<UserPreferences | undefined>;
  upsertUserPreferences(data: InsertUserPreferences): Promise<UserPreferences>;

  // Islamic Names
  getIslamicNames(filters?: { search?: string; gender?: string }): Promise<IslamicName[]>;
  getIslamicNameById(id: number): Promise<IslamicName | undefined>;
  createIslamicName(data: InsertIslamicName): Promise<IslamicName>;
  seedIslamicNames(names: InsertIslamicName[]): Promise<void>;

  // Favorite Names
  getFavoriteNames(userId?: string): Promise<(FavoriteName & { name: IslamicName })[]>;
  addFavoriteName(data: InsertFavoriteName): Promise<FavoriteName>;
  removeFavoriteName(userId: string, nameId: number): Promise<void>;

  // Tasbih History
  getTasbihHistory(userId?: string, limit?: number): Promise<TasbihHistory[]>;
  saveTasbihCount(data: InsertTasbihHistory): Promise<TasbihHistory>;
}

export class Storage implements IStorage {
  // User Preferences
  async getUserPreferences(userId: string = "default"): Promise<UserPreferences | undefined> {
    const result = await db.select().from(userPreferences).where(eq(userPreferences.userId, userId)).limit(1);
    return result[0];
  }

  async upsertUserPreferences(data: InsertUserPreferences): Promise<UserPreferences> {
    const existing = await this.getUserPreferences(data.userId);
    
    if (existing) {
      const [updated] = await db
        .update(userPreferences)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(userPreferences.userId, data.userId))
        .returning();
      return updated;
    } else {
      const [created] = await db.insert(userPreferences).values(data).returning();
      return created;
    }
  }

  // Islamic Names
  async getIslamicNames(filters?: { search?: string; gender?: string }): Promise<IslamicName[]> {
    const conditions = [];

    if (filters?.search) {
      conditions.push(
        or(
          ilike(islamicNames.name, `%${filters.search}%`),
          ilike(islamicNames.meaning, `%${filters.search}%`)
        )
      );
    }

    if (filters?.gender && filters.gender !== "all") {
      conditions.push(eq(islamicNames.gender, filters.gender));
    }

    if (conditions.length > 0) {
      return await db.select().from(islamicNames).where(and(...conditions));
    }

    return await db.select().from(islamicNames);
  }

  async getIslamicNameById(id: number): Promise<IslamicName | undefined> {
    const result = await db.select().from(islamicNames).where(eq(islamicNames.id, id)).limit(1);
    return result[0];
  }

  async createIslamicName(data: InsertIslamicName): Promise<IslamicName> {
    const [created] = await db.insert(islamicNames).values(data).returning();
    return created;
  }

  async seedIslamicNames(names: InsertIslamicName[]): Promise<void> {
    await db.insert(islamicNames).values(names).onConflictDoNothing();
  }

  // Favorite Names
  async getFavoriteNames(userId: string = "default"): Promise<(FavoriteName & { name: IslamicName })[]> {
    const results = await db
      .select({
        id: favoriteNames.id,
        userId: favoriteNames.userId,
        nameId: favoriteNames.nameId,
        createdAt: favoriteNames.createdAt,
        name: islamicNames,
      })
      .from(favoriteNames)
      .innerJoin(islamicNames, eq(favoriteNames.nameId, islamicNames.id))
      .where(eq(favoriteNames.userId, userId))
      .orderBy(desc(favoriteNames.createdAt));

    return results;
  }

  async addFavoriteName(data: InsertFavoriteName): Promise<FavoriteName> {
    const [created] = await db.insert(favoriteNames).values(data).returning();
    return created;
  }

  async removeFavoriteName(userId: string, nameId: number): Promise<void> {
    await db.delete(favoriteNames).where(
      and(
        eq(favoriteNames.userId, userId),
        eq(favoriteNames.nameId, nameId)
      )
    );
  }

  // Tasbih History
  async getTasbihHistory(userId: string = "default", limit: number = 10): Promise<TasbihHistory[]> {
    return await db
      .select()
      .from(tasbihHistory)
      .where(eq(tasbihHistory.userId, userId))
      .orderBy(desc(tasbihHistory.createdAt))
      .limit(limit);
  }

  async saveTasbihCount(data: InsertTasbihHistory): Promise<TasbihHistory> {
    const [created] = await db.insert(tasbihHistory).values(data).returning();
    return created;
  }
}

export const storage = new Storage();
