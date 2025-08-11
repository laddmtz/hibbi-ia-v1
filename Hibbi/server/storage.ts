import { type GeneratedImage, type InsertGeneratedImage, type GenerationRequest, type InsertGenerationRequest } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createGenerationRequest(request: InsertGenerationRequest): Promise<GenerationRequest>;
  getGenerationRequest(id: string): Promise<GenerationRequest | undefined>;
  updateGenerationRequestStatus(id: string, status: string): Promise<void>;
  createGeneratedImage(image: InsertGeneratedImage): Promise<GeneratedImage>;
  getGeneratedImages(limit?: number): Promise<GeneratedImage[]>;
  getGeneratedImage(id: string): Promise<GeneratedImage | undefined>;
}

export class MemStorage implements IStorage {
  private generationRequests: Map<string, GenerationRequest>;
  private generatedImages: Map<string, GeneratedImage>;

  constructor() {
    this.generationRequests = new Map();
    this.generatedImages = new Map();
  }

  async createGenerationRequest(insertRequest: InsertGenerationRequest): Promise<GenerationRequest> {
    const id = randomUUID();
    const request: GenerationRequest = {
      id,
      prompt: insertRequest.prompt,
      negativePrompt: insertRequest.negativePrompt ?? null,
      width: insertRequest.width ?? 512,
      height: insertRequest.height ?? 512,
      steps: insertRequest.steps ?? 20,
      cfgScale: insertRequest.cfgScale ?? 7,
      seed: insertRequest.seed ?? null,
      model: insertRequest.model ?? "stable-diffusion-v1-5",
      style: insertRequest.style ?? null,
      status: "pending",
      createdAt: new Date(),
    };
    this.generationRequests.set(id, request);
    return request;
  }

  async getGenerationRequest(id: string): Promise<GenerationRequest | undefined> {
    return this.generationRequests.get(id);
  }

  async updateGenerationRequestStatus(id: string, status: string): Promise<void> {
    const request = this.generationRequests.get(id);
    if (request) {
      request.status = status;
      this.generationRequests.set(id, request);
    }
  }

  async createGeneratedImage(insertImage: InsertGeneratedImage): Promise<GeneratedImage> {
    const id = randomUUID();
    const image: GeneratedImage = {
      id,
      prompt: insertImage.prompt,
      negativePrompt: insertImage.negativePrompt ?? null,
      imageUrl: insertImage.imageUrl,
      width: insertImage.width ?? 512,
      height: insertImage.height ?? 512,
      steps: insertImage.steps ?? 20,
      cfgScale: insertImage.cfgScale ?? 7,
      seed: insertImage.seed ?? null,
      model: insertImage.model ?? "stable-diffusion-v1-5",
      style: insertImage.style ?? null,
      createdAt: new Date(),
    };
    this.generatedImages.set(id, image);
    return image;
  }

  async getGeneratedImages(limit: number = 50): Promise<GeneratedImage[]> {
    const images = Array.from(this.generatedImages.values());
    return images
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async getGeneratedImage(id: string): Promise<GeneratedImage | undefined> {
    return this.generatedImages.get(id);
  }
}

export const storage = new MemStorage();
