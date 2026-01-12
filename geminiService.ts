
import { GoogleGenAI } from "@google/genai";
import { UserRole } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGuruAdvice = async (role: UserRole, userQuery: string) => {
  const modelName = 'gemini-3-flash-preview';
  
  const systemPrompt = `You are "BD GURU", an expert AI tutor for a Learning Management System. 
  The current user is a ${role}. 
  Provide professional, encouraging, and specific advice related to their role within a franchise business environment.
  Keep responses concise and actionable.`;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: userQuery,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that request at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The Guru is currently meditating. Please try again in a few moments.";
  }
};

export const editImageWithGuru = async (imageB64: string, mimeType: string, prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: imageB64,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    return null;
  } catch (error) {
    console.error("Image Edit Error:", error);
    throw error;
  }
};
