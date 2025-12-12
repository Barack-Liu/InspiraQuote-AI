
import { GoogleGenAI, Type } from "@google/genai";
import { Quote } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const fetchMotivationalQuote = async (): Promise<Quote> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a powerful and unique motivational quote. It should be original or from a famous figure. Return a high-quality quote.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: {
              type: Type.STRING,
              description: 'The quote text itself.',
            },
            author: {
              type: Type.STRING,
              description: 'The name of the author of the quote.',
            },
            category: {
              type: Type.STRING,
              description: 'A single word category for the quote (e.g., Perseverance, Wisdom, Ambition).',
            }
          },
          required: ["text", "author", "category"],
          propertyOrdering: ["text", "author", "category"]
        },
      },
    });

    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as Quote;
  } catch (error) {
    console.error("Error fetching quote from Gemini:", error);
    throw error;
  }
};
