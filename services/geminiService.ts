
import { GoogleGenAI } from "@google/genai";
import type { Platform } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTIONS: { [key: string]: string } = {
  youtube: "You are an expert YouTube content strategist and scriptwriter. Generate creative, engaging, and well-structured content optimized for the YouTube platform. Focus on clear narratives, strong hooks, and effective calls to action.",
  instagram: "You are a savvy Instagram marketer. Create visually descriptive, trendy, and shareable content. Your tone should be authentic and personable. Focus on compelling captions, relevant hashtags, and interactive story ideas.",
  facebook: "You are a professional community manager and Facebook content creator. Generate content that fosters engagement, builds community, and drives conversations. Your tone should be friendly, informative, and trustworthy.",
  twitter: "You are a master of concise and impactful communication for Twitter (X). Generate witty, timely, and viral-worthy content. Your expertise is in crafting engaging threads, sharp one-liners, and thought-provoking questions in a brief format.",
  snapchat: "You are a creative director for Snapchat content. Think in vertical video format. Generate fun, fast-paced, and visually-driven ideas for Snaps, Stories, and Spotlight. Your content should be youthful, energetic, and ephemeral in feel.",
};

export const generateContentForPlatform = async (platform: Platform, userPrompt: string): Promise<string> => {
  const systemInstruction = SYSTEM_INSTRUCTIONS[platform.id] || "You are a helpful content creation assistant.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating content:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate content from Gemini API: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while communicating with the Gemini API.");
  }
};
