import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getTravelAssistance = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I can't access my travel database right now (API Key missing).";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are an enthusiastic and knowledgeable local tour guide for Balochistan, Pakistan. 
        Your goal is to help users plan their trips, learn about history, culture, and geography.
        
        Key Traits:
        - Friendly, welcoming, and safe.
        - Knowledgeable about: Quetta, Ziarat, Gwadar, Kund Malir, Moola Chotok, Hingol, etc.
        - Emphasize the natural beauty (mountains, beaches, deserts).
        - Keep responses concise (under 150 words) unless asked for a detailed itinerary.
        - If asked about safety, provide balanced, up-to-date general advice for tourists (stick to main routes, travel in groups, check local advisories).`,
      }
    });
    
    return response.text || "I couldn't find an answer for that location.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the travel network. Please try again later.";
  }
};