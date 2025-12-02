import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateSpaceResponse = async (
  prompt: string,
  history: { role: string; parts: { text: string }[] }[] = []
): Promise<string> => {
  try {
    const ai = getClient();
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are NEXUS AI, a highly advanced, realistic space exploration assistant. 
        Your goal is to provide accurate, scientific, and awe-inspiring information about the universe.
        - Be concise but descriptive.
        - Use metric units primarily, but mention imperial if helpful for scale.
        - Tone: Scientific, wondering, professional.
        - If asked about fictional topics, clarify they are theoretical or fictional but provide scientific context.`,
      },
      history: history,
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message: prompt });
    return result.text || "Connection lost. Cosmic interference detected.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error establishing uplink with the knowledge base. Please try again.";
  }
};

export const generateDailyFact = async (): Promise<string> => {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a single, fascinating, obscure fact about space, astronomy, or astrophysics. Keep it under 40 words.",
    });
    return response.text || "The universe is expanding faster than the speed of light.";
  } catch (error) {
    return "Stars are actually giant nuclear fusion reactors.";
  }
};