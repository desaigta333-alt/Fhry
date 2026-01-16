
import { GoogleGenAI } from "@google/genai";

/**
 * Fix: Generates a chat response using Gemini 3 Flash.
 * Handles conversation history by mapping it to the SDK's Content structure.
 */
export async function generateChatResponse(history: { role: string, parts: string }[], message: string): Promise<string> {
  // Always initialize inside the function to ensure the latest API key is used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Transform local history (parts as string) to SDK parts (array of objects)
  const contents = history.map(h => ({
    role: h.role === 'model' ? 'model' : 'user',
    parts: [{ text: h.parts }]
  }));
  
  // Append current user turn
  contents.push({ role: 'user', parts: [{ text: message }] });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents,
      config: {
        systemInstruction: "You are BharatSmart, a helpful AI assistant for users in India. Respond in a friendly and professional tone. Use cultural references or emojis like '🙏' where appropriate. Be concise and culturally aware."
      }
    });
    
    // Use .text property directly as per guidelines
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while connecting to the AI. Please try again.";
  }
}

/**
 * Fix: Generates emoji suggestions based on input description.
 */
export async function generateEmojiSuggestion(text: string): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Suggest exactly 8 relevant emojis for this mood or description: "${text}". Return ONLY the emojis with no text.`,
    });
    
    return response.text || "✨";
  } catch (error) {
    console.error("Gemini Emoji Error:", error);
    return "✨";
  }
}
