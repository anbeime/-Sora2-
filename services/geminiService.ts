import { GoogleGenAI, Type, Schema } from "@google/genai";
import { GenerationResult } from "../types";

// Initialize the client. 
// Note: In a production environment, never expose keys in client-side code unless restricted by domain.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    scenes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER, description: "The sequence number of the shot/scene." },
          time_location: { type: Type.STRING, description: "Time and location of the scene (e.g., 'Night, Old Pier')." },
          action: { type: Type.STRING, description: "Brief description of character actions." },
          emotion: { type: Type.STRING, description: "Key emotional keywords (e.g., 'Lonely', 'Surprised')." },
          visual_description: { type: Type.STRING, description: "Detailed visual description of the scene composition, lighting, and atmosphere." },
          midjourney_prompt: { type: Type.STRING, description: "An optimized English prompt for Midjourney/Stable Diffusion based on the visual description." },
          sora_prompt: { type: Type.STRING, description: "An optimized Sora 2.0 video prompt including camera movement, lighting, realism, and motion details." },
        },
        required: ["id", "time_location", "action", "emotion", "visual_description", "midjourney_prompt", "sora_prompt"],
      },
    },
  },
  required: ["scenes"],
};

export const generateStoryboard = async (novelText: string): Promise<GenerationResult> => {
  if (!novelText.trim()) {
    throw new Error("Input text cannot be empty.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        You are an expert film director and AI prompt engineer. 
        Analyze the following novel segment and break it down into a visual storyboard.
        
        For each distinct shot or beat:
        1. Extract the time, location, action, and emotion.
        2. Create a detailed visual description.
        3. Write a high-quality Image Generation Prompt (for Midjourney/SD) focusing on art style, lighting, and composition.
        4. Write a high-quality Video Generation Prompt (for Sora 2.0) focusing on motion, camera angles (e.g., dolly in, drone shot), physics, and photorealism.

        Novel Segment:
        "${novelText}"
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7, // Slightly creative but structured
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as GenerationResult;
    } else {
      throw new Error("No response text generated.");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};