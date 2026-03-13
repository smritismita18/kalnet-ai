import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY environment variable is not set");
}

const genAI = new GoogleGenerativeAI(apiKey);

export const geminiModel = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
});

export async function generateExplanation(topic: string): Promise<string> {
  const prompt = `Explain the topic "${topic}" in simple, clear terms suitable for a student. 
  Keep the explanation concise (2-4 paragraphs), friendly, and easy to understand.
  Avoid jargon where possible, and when technical terms are needed, briefly explain them.
  Do not use markdown formatting like ** or ## — write in plain, readable paragraphs only.`;

  const result = await geminiModel.generateContent(prompt);
  const response = await result.response;
  return response.text();
}
