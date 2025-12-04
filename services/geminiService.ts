import { GoogleGenAI, Type } from "@google/genai";
import { AiRecommendation } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is not defined");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateDailySpecial = async (): Promise<AiRecommendation> => {
  try {
    const ai = getClient();
    const model = "gemini-2.5-flash";
    
    // Determine time of day for context
    const hour = new Date().getHours();
    let timeContext = "morning";
    if (hour >= 12 && hour < 17) timeContext = "afternoon";
    if (hour >= 17) timeContext = "evening";

    const prompt = `Create a special coffee recommendation for a coffee shop menu. 
    It is currently ${timeContext}. 
    Suggest a drink name, a short tantalizing description (max 20 words), and a catchy 3-word tagline.
    Return strictly JSON.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            tagline: { type: Type.STRING }
          },
          required: ["name", "description", "tagline"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AiRecommendation;
  } catch (error) {
    console.error("Error generating special:", error);
    // Fallback
    return {
      name: "Classic Espresso",
      description: "Rich, bold, and perfect for any time of day.",
      tagline: "Bold. Pure. Energy."
    };
  }
};