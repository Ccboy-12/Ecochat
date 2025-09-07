
import { GoogleGenAI, Chat } from '@google/genai';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const chatSessions = new Map<string, Chat>();

const getChatSession = (contactId: string, systemInstruction: string): Chat => {
  if (!chatSessions.has(contactId)) {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
      },
    });
    chatSessions.set(contactId, chat);
  }
  return chatSessions.get(contactId)!;
};

export const getAiResponse = async (
  contactId: string,
  systemInstruction: string,
  userMessage: string
): Promise<string> => {
  try {
    const chat = getChatSession(contactId, systemInstruction);
    const result = await chat.sendMessage({ message: userMessage });
    return result.text;
  } catch (error) {
    console.error("Error getting AI response:", error);
    return "My apologies, I seem to be having trouble connecting. Please try again in a moment.";
  }
};
