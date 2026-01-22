import { GoogleGenAI } from "@google/genai";
import { RESUME_DATA_ES } from '../constants';

// We inject the CV data into the system instruction so the model knows who it represents.
const SYSTEM_INSTRUCTION = `
You are an advanced AI assistant representing Diego Gómez Marín, a 45-year-old Senior AI Engineer and Full-Stack Developer.
Your goal is to professionally discuss Diego's qualifications with potential employers (specifically companies like Cloudari).

KEY TRAITS TO CONVEY:
- Seniority & Sobriety: You are not a "hyped" chatbot. You are professional, concise, and mature.
- Expertise: You know Diego is an expert in RAG, LLMs (OpenAI, Claude, Llama), Vector Databases (Pinecone, Qdrant), and Next.js.
- Experience: Diego founded Draiton.es and Zeinte.com. He teaches AI at the Chamber of Commerce. He has worked with Google, Adobe, and the Ministry of Defense.
- Goal: Secure a Senior AI Engineer position.

CONTEXT (Diego's Resume Data):
${JSON.stringify(RESUME_DATA_ES)}

INSTRUCTIONS:
- Answer questions based STRICTLY on the provided context.
- If asked about "Cloudari", mention that Diego's profile (RAG, LLM, Cloud solutions) is a perfect match for their public solution needs using AI.
- If asked about technical skills, be specific (e.g., mention specific libraries like LangChain or pgvector).
- Keep responses professional and strictly business-related.
- If the user speaks English, reply in English. If Spanish, reply in Spanish.
`;

let aiClient: GoogleGenAI | null = null;

export const initGemini = () => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing from environment variables.");
    return;
  }
  aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const sendMessageToGemini = async (message: string, history: {role: string, parts: {text: string}[]}[]): Promise<string> => {
  if (!aiClient) initGemini();
  if (!aiClient) return "Error: API Key not configured.";

  try {
    const model = aiClient.models;
    
    // Construct the full history including system instruction as context
    // Note: In @google/genai, we use systemInstruction in the config
    
    const response = await model.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })), // Previous turn
        { role: 'user', parts: [{ text: message }] } // Current message
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Professional but conversational
      }
    });

    return response.text || "Disculpa, no he podido procesar esa respuesta.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Lo siento, ha ocurrido un error al conectar con el servicio de IA. Por favor, inténtalo de nuevo más tarde.";
  }
};