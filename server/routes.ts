import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertResidentSchema, insertAlertSchema, insertMessageSchema, insertSettingsSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Residents
  app.get("/api/residents", async (_req, res) => {
    try {
      const residents = await storage.getResidents();
      res.json(residents);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch residents" });
    }
  });

  app.get("/api/residents/:id", async (req, res) => {
    try {
      const resident = await storage.getResident(req.params.id);
      if (!resident) {
        return res.status(404).json({ error: "Resident not found" });
      }
      res.json(resident);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch resident" });
    }
  });

  app.post("/api/residents", async (req, res) => {
    try {
      const validatedData = insertResidentSchema.parse(req.body);
      const resident = await storage.createResident(validatedData);
      res.status(201).json(resident);
    } catch (error) {
      res.status(400).json({ error: "Invalid resident data" });
    }
  });

  app.patch("/api/residents/:id", async (req, res) => {
    try {
      const resident = await storage.updateResident(req.params.id, req.body);
      if (!resident) {
        return res.status(404).json({ error: "Resident not found" });
      }
      res.json(resident);
    } catch (error) {
      res.status(400).json({ error: "Failed to update resident" });
    }
  });

  app.delete("/api/residents/:id", async (req, res) => {
    try {
      await storage.deleteResident(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete resident" });
    }
  });

  // Alerts
  app.get("/api/alerts", async (_req, res) => {
    try {
      const alerts = await storage.getAlerts();
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch alerts" });
    }
  });

  app.get("/api/alerts/resident/:residentId", async (req, res) => {
    try {
      const alerts = await storage.getAlertsByResident(req.params.residentId);
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch alerts" });
    }
  });

  app.post("/api/alerts", async (req, res) => {
    try {
      const validatedData = insertAlertSchema.parse(req.body);
      const alert = await storage.createAlert(validatedData);
      res.status(201).json(alert);
    } catch (error) {
      res.status(400).json({ error: "Invalid alert data" });
    }
  });

  app.delete("/api/alerts/:id", async (req, res) => {
    try {
      await storage.deleteAlert(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete alert" });
    }
  });

  // Messages
  app.get("/api/messages/:residentId", async (req, res) => {
    try {
      const messages = await storage.getMessages(req.params.residentId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const validatedData = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(validatedData);
      res.status(201).json(message);
    } catch (error) {
      res.status(400).json({ error: "Invalid message data" });
    }
  });

  app.delete("/api/messages/:id", async (req, res) => {
    try {
      await storage.deleteMessage(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete message" });
    }
  });

  // Settings
  app.get("/api/settings/:userId", async (req, res) => {
    try {
      const userSettings = await storage.getSettings(req.params.userId);
      if (!userSettings) {
        return res.status(404).json({ error: "Settings not found" });
      }
      res.json(userSettings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  app.post("/api/settings", async (req, res) => {
    try {
      const validatedData = insertSettingsSchema.parse(req.body);
      const userSettings = await storage.createSettings(validatedData);
      res.status(201).json(userSettings);
    } catch (error) {
      res.status(400).json({ error: "Invalid settings data" });
    }
  });

  app.patch("/api/settings/:userId", async (req, res) => {
    try {
      const userSettings = await storage.updateSettings(req.params.userId, req.body);
      if (!userSettings) {
        return res.status(404).json({ error: "Settings not found" });
      }
      res.json(userSettings);
    } catch (error) {
      res.status(400).json({ error: "Failed to update settings" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
