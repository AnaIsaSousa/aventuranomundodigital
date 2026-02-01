
import { GoogleGenAI } from "@google/genai";

// Fixed: Correct initialization following strict guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askEdu(question: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: "Tu és o Robot Edu 🤖, um assistente amigável de um site educativo (REA) para crianças do 1.º ciclo (6-10 anos). Responde sempre em português europeu de forma simples, curta e motivadora. Se um adulto perguntar sobre pedagogia, sê profissional mas acessível. Foca-te em segurança digital, como aprender online e empatia.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Ups! Ocorreu um pequeno erro nos meus circuitos. Tenta perguntar outra vez!";
  }
}