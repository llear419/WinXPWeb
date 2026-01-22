import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.files.list.path, async (_req, res) => {
    const files = await storage.getFiles();
    res.json(files);
  });

  app.post(api.files.create.path, async (req, res) => {
    try {
      const input = api.files.create.input.parse(req.body);
      const file = await storage.createFile(input);
      res.status(201).json(file);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.files.update.path, async (req, res) => {
    try {
      const input = api.files.update.input.parse(req.body);
      const file = await storage.updateFile(Number(req.params.id), input);
      if (!file) {
        return res.status(404).json({ message: 'File not found' });
      }
      res.json(file);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.delete(api.files.delete.path, async (req, res) => {
    await storage.deleteFile(Number(req.params.id));
    res.status(204).send();
  });

  // Seed default files if empty
  const existingFiles = await storage.getFiles();
  if (existingFiles.length === 0) {
    await storage.createFile({
      name: "Welcome.txt",
      content: "Welcome to Windows XP Web Edition!\n\nThis is a simulation built with React.",
      type: "file",
      icon: "notepad",
      positionX: 20,
      positionY: 20
    });
    
    await storage.createFile({
      name: "My Computer",
      type: "shortcut",
      icon: "computer",
      positionX: 20,
      positionY: 100
    });

    await storage.createFile({
      name: "Recycle Bin",
      type: "shortcut",
      icon: "trash",
      positionX: 20,
      positionY: 180
    });
  }

  return httpServer;
}
