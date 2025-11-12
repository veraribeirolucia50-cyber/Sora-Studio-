import { GoogleGenAI } from "@google/genai";

// This is a global variable from the environment, we declare it here to satisfy TypeScript
declare var process: {
  env: {
    API_KEY: string;
  }
};

const pollOperation = async <T,>(ai: GoogleGenAI, operation: any): Promise<T> => {
  let currentOperation = operation;
  while (!currentOperation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10 seconds
    try {
      currentOperation = await ai.operations.getVideosOperation({ operation: currentOperation });
    } catch (e) {
      console.error("Polling failed:", e);
      throw new Error("Failed while checking video generation status.");
    }
  }
  return currentOperation.response;
};

export const generateVideo = async (prompt: string, model: string): Promise<string> => {
  // Create a new instance for each call to ensure the latest API key is used.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    let operation = await ai.models.generateVideos({
      model: model,
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    const result: any = await pollOperation(ai, operation);
    
    const downloadLink = result?.generatedVideos?.[0]?.video?.uri;

    if (!downloadLink) {
      throw new Error("Video URI not found in API response.");
    }
    
    // The download link requires the API key to be appended for access
    const finalUrl = `${downloadLink}&key=${process.env.API_KEY}`;
    
    return finalUrl;

  } catch (e: any) {
    console.error("Error generating video:", e);
    throw new Error(e.message || "Failed to generate video.");
  }
};

export const generateImages = async (prompt: string, model: string, numberOfImages: number): Promise<string[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateImages({
      model: model,
      prompt: prompt,
      config: {
        numberOfImages: numberOfImages,
        outputMimeType: 'image/png',
        aspectRatio: '16:9',
      },
    });

    return response.generatedImages.map(img => `data:image/png;base64,${img.image.imageBytes}`);
  } catch (e: any) {
    console.error("Error generating images:", e);
    throw new Error(e.message || "Failed to generate images.");
  }
};
