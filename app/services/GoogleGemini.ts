import { GoogleGenAI } from "@google/genai";

export async function callGemini(input: string) {
    const apiKey = process.env.GOOGLE_GEMINI_API_KEY || '';
    const ai = new GoogleGenAI({
        apiKey: apiKey,
    });

    const interaction = await ai.interactions.create({
        model: "gemini-3.6-flash",
        input: input,
    });
    console.log(interaction.output_text);
}
