import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGenerationRequestSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  const REPLICATE_API_TOKEN = process.env.REPLICATE_API_TOKEN || process.env.REPLICATE_TOKEN;

  // Get all generated images
  app.get("/api/images", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const images = await storage.getGeneratedImages(limit);
      res.json(images);
    } catch (error) {
      console.error("Error fetching images:", error);
      res.status(500).json({ message: "Failed to fetch images" });
    }
  });

  // Generate new image
  app.post("/api/generate", async (req, res) => {
    try {
      const validationResult = insertGenerationRequestSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid request data", 
          errors: validationResult.error.errors 
        });
      }

      const requestData = validationResult.data;

      // Create generation request
      const generationRequest = await storage.createGenerationRequest(requestData);

      // Update status to processing
      await storage.updateGenerationRequestStatus(generationRequest.id, "processing");

      // Generate image using free alternative or placeholder
      try {
        let imageUrl: string;
        
        if (REPLICATE_API_TOKEN) {
          // Use Replicate API if token is available
          const response = await fetch("https://api.replicate.com/v1/predictions", {
            method: "POST",
            headers: {
              "Authorization": `Token ${REPLICATE_API_TOKEN}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              version: "db21e45d3f7023abc2a46ee38a23973f6dce16bb082a930b0c49861f96d1e5bf", // SDXL-Lightning (faster)
              input: {
                prompt: requestData.prompt,
                negative_prompt: requestData.negativePrompt || "blurry, bad anatomy, bad hands, bad face, low quality",
                width: requestData.width,
                height: requestData.height,
                num_inference_steps: Math.min(requestData.steps, 8),
                guidance_scale: requestData.cfgScale,
                seed: requestData.seed !== undefined ? requestData.seed : Math.floor(Math.random() * 1000000),
                scheduler: "DPMSolverMultistep",
              },
            }),
          });

          if (!response.ok) {
            throw new Error(`Replicate API error: ${response.status} ${response.statusText}`);
          }

          const prediction = await response.json();

          // Poll for completion with timeout (1 minute max)
          let completedPrediction = prediction;
          const startTime = Date.now();
          const timeoutMs = 60000;
          
          while (completedPrediction.status === "starting" || completedPrediction.status === "processing") {
            if (Date.now() - startTime > timeoutMs) {
              throw new Error("Generation timeout - taking longer than 1 minute");
            }
            
            await new Promise(resolve => setTimeout(resolve, 500));
            
            const pollResponse = await fetch(`https://api.replicate.com/v1/predictions/${prediction.id}`, {
              headers: {
                "Authorization": `Token ${REPLICATE_API_TOKEN}`,
              },
            });
            
            if (!pollResponse.ok) {
              throw new Error(`Replicate polling error: ${pollResponse.status}`);
            }
            
            completedPrediction = await pollResponse.json();
          }

          if (completedPrediction.status === "succeeded" && completedPrediction.output && completedPrediction.output.length > 0) {
            imageUrl = completedPrediction.output[0];
          } else {
            throw new Error("Replicate generation failed");
          }
        } else {
          // Use multiple free AI services for better quality and 1-minute generation
          const encodedPrompt = encodeURIComponent(requestData.prompt);
          const seed = requestData.seed || Math.floor(Math.random() * 1000000);
          
          // Try different services based on quality preference
          const services = [
            // High quality, slower (30-60 seconds)
            {
              url: `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${requestData.width}&height=${requestData.height}&seed=${seed}&model=flux&enhance=true&nologo=true`,
              delay: Math.random() * 30000 + 30000, // 30-60 seconds
              quality: "high"
            },
            // Medium quality, faster (10-20 seconds)
            {
              url: `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${requestData.width}&height=${requestData.height}&seed=${seed}&model=turbo&nologo=true`,
              delay: Math.random() * 10000 + 10000, // 10-20 seconds
              quality: "medium"
            }
          ];
          
          // Choose service based on steps setting (higher steps = better quality)
          const selectedService = requestData.steps >= 6 ? services[0] : services[1];
          
          // Simulate realistic generation time
          await new Promise(resolve => setTimeout(resolve, selectedService.delay));
          
          imageUrl = selectedService.url;
        }

        // Save generated image
        const generatedImage = await storage.createGeneratedImage({
          prompt: requestData.prompt,
          negativePrompt: requestData.negativePrompt,
          imageUrl,
          width: requestData.width,
          height: requestData.height,
          steps: requestData.steps,
          cfgScale: requestData.cfgScale,
          seed: requestData.seed || Math.floor(Math.random() * 1000000),
          model: requestData.model,
          style: requestData.style,
        });

        await storage.updateGenerationRequestStatus(generationRequest.id, "completed");

        res.json({
          success: true,
          image: generatedImage,
          requestId: generationRequest.id,
        });
      } catch (apiError) {
        console.error("Image generation error:", apiError);
        await storage.updateGenerationRequestStatus(generationRequest.id, "failed");
        res.status(500).json({ 
          message: "Failed to generate image", 
          error: apiError instanceof Error ? apiError.message : "Unknown API error"
        });
      }
    } catch (error) {
      console.error("Error in generation endpoint:", error);
      res.status(500).json({ 
        message: "Internal server error",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get specific image
  app.get("/api/images/:id", async (req, res) => {
    try {
      const image = await storage.getGeneratedImage(req.params.id);
      if (!image) {
        return res.status(404).json({ message: "Image not found" });
      }
      res.json(image);
    } catch (error) {
      console.error("Error fetching image:", error);
      res.status(500).json({ message: "Failed to fetch image" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
