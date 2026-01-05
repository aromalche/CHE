
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiFact } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getCharacterFact(char: string): Promise<GeminiFact> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a fun fact and a simple example word for the character "${char}". Keep it educational for kids.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            char: { type: Type.STRING },
            fact: { type: Type.STRING, description: "A very short fun fact (max 15 words)." },
            example: { type: Type.STRING, description: "An example word or item starting with/representing this character." },
          },
          required: ["char", "fact", "example"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      char,
      fact: "Every character is unique and special!",
      example: char === '10' ? "Ten fingers" : `Object starting with ${char}`
    };
  }
}
