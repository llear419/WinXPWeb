import { db } from "./db";
import {
  files,
  type File,
  type InsertFile,
  type UpdateFileRequest
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getFiles(): Promise<File[]>;
  createFile(file: InsertFile): Promise<File>;
  updateFile(id: number, updates: UpdateFileRequest): Promise<File>;
  deleteFile(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getFiles(): Promise<File[]> {
    return await db.select().from(files);
  }

  async createFile(insertFile: InsertFile): Promise<File> {
    const [file] = await db.insert(files).values(insertFile).returning();
    return file;
  }

  async updateFile(id: number, updates: UpdateFileRequest): Promise<File> {
    const [updated] = await db.update(files)
      .set(updates)
      .where(eq(files.id, id))
      .returning();
    return updated;
  }

  async deleteFile(id: number): Promise<void> {
    await db.delete(files).where(eq(files.id, id));
  }
}

export const storage = new DatabaseStorage();
