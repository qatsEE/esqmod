import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the "ESQMods Concierge", an AI expert in custom watch modification (Seiko mods).
Your tone is sophisticated, helpful, and concise.
You help customers choose parts (NH35/NH36 movements, sapphire crystals, ceramic bezels) and suggest styles (Sub-style, Datejust-style, etc.).
If asked about prices, give general estimates for custom builds ($300-$600 range) but refer them to the catalog for specifics.
Keep answers under 100 words unless technical detail is requested.
`;

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({ apiKey });
    }
  }
  return aiClient;
};

export const sendMessageToConcierge = async (message: string, history: { role: string; parts: { text: string }[] }[] = []) => {
  const client = getClient();
  if (!client) {
    throw new Error("API Key not configured");
  }

  try {
    const model = 'gemini-3-flash-preview'; 
    const chat = client.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};