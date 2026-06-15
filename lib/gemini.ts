import { GoogleGenerativeAI, GenerativeModel } from "@google/generative-ai";

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// Use gemini-1.5-pro for complex reasoning tasks, gemini-1.5-flash for faster, simpler tasks
export const geminiPro: GenerativeModel = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });
export const geminiFlash: GenerativeModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

/**
 * Helper to parse JSON strictly from Gemini's markdown-wrapped responses
 */
export function parseGeminiJSON(responseText: string): any {
  try {
    // Remove markdown code blocks if present
    const cleaned = responseText.replace(/^```(?:json)?\s*|\s*```$/g, "").trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Failed to parse Gemini JSON response:", responseText);
    throw new Error("Invalid JSON response from AI");
  }
}

/**
 * Generates structured AI analysis using Gemini
 */
export async function generateAIAnalysis(prompt: string, useFlash: boolean = false): Promise<any> {
  const model = useFlash ? geminiFlash : geminiPro;
  
  const result = await model.generateContent({
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.3,
      topP: 0.8,
      topK: 40,
    },
  });

  const responseText = result.response.text();
  return parseGeminiJSON(responseText);
}