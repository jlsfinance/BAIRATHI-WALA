import { GoogleGenAI } from "@google/genai";

// This service handles interaction with the Gemini API for future AI features
// like "AI Style Advisor" or "Smart Search"

const getGeminiClient = () => {
    if (!process.env.API_KEY) {
        console.warn("Gemini API Key missing");
        return null;
    }
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateProductDescription = async (productName: string) => {
    const ai = getGeminiClient();
    if (!ai) return "AI services unavailable.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `Write a short, punchy marketing description for a sneaker named ${productName}.`,
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Experience premium comfort and style.";
    }
};