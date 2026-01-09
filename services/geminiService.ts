
import { GoogleGenAI, Type } from "@google/genai";
import { Category } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateSentences(prompt: string, category: Category) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 5 high-quality sentences for voice cloning training. 
    Theme/Context: ${prompt}. 
    Category Focus: ${category}.
    The sentences should be phonetically diverse and exhibit specific prosody.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            description: { type: Type.STRING },
            focus: { type: Type.STRING }
          },
          required: ["text", "description", "focus"]
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data.map((item: any, index: number) => ({
      ...item,
      id: `ai-${Date.now()}-${index}`,
      category: Category.CUSTOM
    }));
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    return [];
  }
}
