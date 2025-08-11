import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const generatedImages = pgTable("generated_images", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  prompt: text("prompt").notNull(),
  negativePrompt: text("negative_prompt"),
  imageUrl: text("image_url").notNull(),
  width: integer("width").notNull().default(512),
  height: integer("height").notNull().default(512),
  steps: integer("steps").notNull().default(20),
  cfgScale: integer("cfg_scale").notNull().default(7),
  seed: integer("seed"),
  model: text("model").notNull().default("stable-diffusion-v1-5"),
  style: text("style"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const generationRequests = pgTable("generation_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  prompt: text("prompt").notNull(),
  negativePrompt: text("negative_prompt"),
  width: integer("width").notNull().default(512),
  height: integer("height").notNull().default(512),
  steps: integer("steps").notNull().default(20),
  cfgScale: integer("cfg_scale").notNull().default(7),
  seed: integer("seed"),
  model: text("model").notNull().default("stable-diffusion-v1-5"),
  style: text("style"),
  status: text("status").notNull().default("pending"), // pending, processing, completed, failed
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertGeneratedImageSchema = createInsertSchema(generatedImages).omit({
  id: true,
  createdAt: true,
});

export const insertGenerationRequestSchema = createInsertSchema(generationRequests).omit({
  id: true,
  createdAt: true,
  status: true,
});

export type InsertGeneratedImage = z.infer<typeof insertGeneratedImageSchema>;
export type GeneratedImage = typeof generatedImages.$inferSelect;
export type InsertGenerationRequest = z.infer<typeof insertGenerationRequestSchema>;
export type GenerationRequest = typeof generationRequests.$inferSelect;
