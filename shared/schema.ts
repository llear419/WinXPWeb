import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const files = pgTable("files", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  content: text("content"), // For text files
  type: text("type").notNull(), // 'file', 'folder', 'shortcut'
  icon: text("icon").notNull(), // Icon identifier (e.g., 'my-computer', 'folder', 'notepad')
  parentId: integer("parent_id"), // For directory structure (null for desktop/root)
  positionX: integer("position_x").default(0), // Desktop icon X position
  positionY: integer("position_y").default(0), // Desktop icon Y position
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFileSchema = createInsertSchema(files).omit({ 
  id: true, 
  createdAt: true 
});

export type File = typeof files.$inferSelect;
export type InsertFile = z.infer<typeof insertFileSchema>;

// API Types
export type CreateFileRequest = InsertFile;
export type UpdateFileRequest = Partial<InsertFile>;
export type FileResponse = File;
