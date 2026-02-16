
import { GoogleGenAI, Type } from "@google/genai";

export const getWorkoutAdvice = async (userGoal: string, currentLevel: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User goal: ${userGoal}. Experience level: ${currentLevel}. 
      As a specialized LA FIT trainer, suggest a targeted muscle group session (Legs, Upper, Lower, or Core) 
      and 3 key exercises. Be motivating and use a premium gym tone.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sessionType: { type: Type.STRING, description: "The type of session recommended" },
            motivation: { type: Type.STRING, description: "A short motivational quote" },
            exercises: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 exercises"
            },
            reasoning: { type: Type.STRING, description: "Why this session fits their goal" }
          },
          required: ["sessionType", "motivation", "exercises", "reasoning"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
