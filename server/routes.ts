import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserPreferencesSchema, insertFavoriteNameSchema, insertTasbihHistorySchema } from "@shared/schema";

const ALADHAN_API = "https://api.aladhan.com/v1";
const QURAN_API = "http://api.alquran.cloud/v1";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // ===== PRAYER TIMES =====
  
  // Get prayer times by city
  app.get("/api/prayer-times/city", async (req, res) => {
    try {
      const { city = "London", country = "UK", method = "3" } = req.query;
      const response = await fetch(
        `${ALADHAN_API}/timingsByCity?city=${city}&country=${country}&method=${method}`
      );
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Prayer times error:", error);
      res.status(500).json({ error: "Failed to fetch prayer times" });
    }
  });

  // Get prayer times by coordinates
  app.get("/api/prayer-times/coordinates", async (req, res) => {
    try {
      const { latitude, longitude, method = "3" } = req.query;
      const response = await fetch(
        `${ALADHAN_API}/timings?latitude=${latitude}&longitude=${longitude}&method=${method}`
      );
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Prayer times error:", error);
      res.status(500).json({ error: "Failed to fetch prayer times" });
    }
  });

  // Get monthly calendar
  app.get("/api/prayer-times/calendar", async (req, res) => {
    try {
      const { city = "London", country = "UK", method = "3", month, year } = req.query;
      const response = await fetch(
        `${ALADHAN_API}/calendarByCity?city=${city}&country=${country}&method=${method}&month=${month}&year=${year}`
      );
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Calendar error:", error);
      res.status(500).json({ error: "Failed to fetch calendar" });
    }
  });

  // ===== QURAN =====

  // Get all surahs list
  app.get("/api/quran/surahs", async (req, res) => {
    try {
      const response = await fetch(`${QURAN_API}/surah`);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Quran surahs error:", error);
      res.status(500).json({ error: "Failed to fetch surahs" });
    }
  });

  // Get specific surah with translation
  app.get("/api/quran/surah/:number", async (req, res) => {
    try {
      const { number } = req.params;
      const { translation = "en.sahih" } = req.query;
      
      // Fetch Arabic and translation in one request
      const response = await fetch(
        `${QURAN_API}/surah/${number}/editions/quran-uthmani,${translation}`
      );
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Quran surah error:", error);
      res.status(500).json({ error: "Failed to fetch surah" });
    }
  });

  // ===== USER PREFERENCES =====

  app.get("/api/preferences", async (req, res) => {
    try {
      const userId = (req.query.userId as string) || "default";
      const prefs = await storage.getUserPreferences(userId);
      
      if (!prefs) {
        // Return defaults
        return res.json({
          city: "London",
          country: "UK",
          calculationMethod: 3,
        });
      }
      
      res.json(prefs);
    } catch (error) {
      console.error("Get preferences error:", error);
      res.status(500).json({ error: "Failed to get preferences" });
    }
  });

  app.post("/api/preferences", async (req, res) => {
    try {
      const result = insertUserPreferencesSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error });
      }

      const prefs = await storage.upsertUserPreferences(result.data);
      res.json(prefs);
    } catch (error) {
      console.error("Save preferences error:", error);
      res.status(500).json({ error: "Failed to save preferences" });
    }
  });

  // ===== ISLAMIC NAMES =====

  app.get("/api/names", async (req, res) => {
    try {
      const { search, gender } = req.query;
      const names = await storage.getIslamicNames({
        search: search as string,
        gender: gender as string,
      });
      res.json(names);
    } catch (error) {
      console.error("Get names error:", error);
      res.status(500).json({ error: "Failed to get names" });
    }
  });

  app.get("/api/names/favorites", async (req, res) => {
    try {
      const userId = (req.query.userId as string) || "default";
      const favorites = await storage.getFavoriteNames(userId);
      res.json(favorites);
    } catch (error) {
      console.error("Get favorites error:", error);
      res.status(500).json({ error: "Failed to get favorites" });
    }
  });

  app.post("/api/names/favorites", async (req, res) => {
    try {
      const result = insertFavoriteNameSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error });
      }

      const favorite = await storage.addFavoriteName(result.data);
      res.json(favorite);
    } catch (error) {
      console.error("Add favorite error:", error);
      res.status(500).json({ error: "Failed to add favorite" });
    }
  });

  app.delete("/api/names/favorites/:nameId", async (req, res) => {
    try {
      const userId = (req.query.userId as string) || "default";
      const nameId = parseInt(req.params.nameId);
      
      await storage.removeFavoriteName(userId, nameId);
      res.json({ success: true });
    } catch (error) {
      console.error("Remove favorite error:", error);
      res.status(500).json({ error: "Failed to remove favorite" });
    }
  });

  // ===== TASBIH =====

  app.get("/api/tasbih/history", async (req, res) => {
    try {
      const userId = (req.query.userId as string) || "default";
      const limit = parseInt((req.query.limit as string) || "10");
      
      const history = await storage.getTasbihHistory(userId, limit);
      res.json(history);
    } catch (error) {
      console.error("Get tasbih history error:", error);
      res.status(500).json({ error: "Failed to get history" });
    }
  });

  app.post("/api/tasbih/save", async (req, res) => {
    try {
      const result = insertTasbihHistorySchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error });
      }

      const saved = await storage.saveTasbihCount(result.data);
      res.json(saved);
    } catch (error) {
      console.error("Save tasbih error:", error);
      res.status(500).json({ error: "Failed to save count" });
    }
  });

  return httpServer;
}
