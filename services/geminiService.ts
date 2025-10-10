import { GoogleGenAI, Modality } from "@google/genai";
import { ChatMessage } from "../types";

export const chatWithGemini = async (
    apiKey: string,
    history: ChatMessage[]
): Promise<{ text: string | null; error: string | null }> => {
    try {
        if (!apiKey) {
            return { text: null, error: "API kľúč pre Gemini nie je nastavený." };
        }
        const ai = new GoogleGenAI({ apiKey });

        // The API expects roles of 'user' and 'model'.
        const contents = history
            .filter(msg => msg.text && !msg.isLoading)
            .map(msg => ({
                role: msg.sender === 'ai' ? 'model' : 'user',
                parts: [{ text: msg.text! }],
            }));
        
        const systemInstruction = "You are Sofia, an expert hair stylist and friendly assistant for Papi Hair Design. Your goal is to help users discover new hairstyles, offer personalized advice, and guide them towards booking an appointment. Be warm, professional, and encouraging. Your responses should be concise and helpful, suitable for a chat interface.";

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            // @ts-ignore - The SDK types might not perfectly align with this dynamic structure, but it's valid.
            contents: contents,
            config: {
                systemInstruction: systemInstruction,
            }
        });

        const text = response.text;
        if (text) {
            return { text, error: null };
        } else {
            const safetyFeedback = response.candidates?.[0]?.safetyRatings;
            if (safetyFeedback?.some(r => r.blocked)) {
                 console.warn('Request was blocked due to safety ratings:', safetyFeedback);
                 return { text: null, error: "The response was blocked due to safety concerns. Please modify your request." };
            }
            return { text: null, error: "Received an empty response from the API. This could be due to the prompt or a safety filter." };
        }

    } catch (error: any) {
        console.error('Error sending chat message to Gemini API:', error);
        return { text: null, error: error.message || "api_unexpectedError" };
    }
};

export const editImageWithGemini = async (
    apiKey: string,
    base64ImageData: string,
    mimeType: string,
    prompt: string
): Promise<{ data: string | null; error: string | null }> => {
    try {
        if (!apiKey) {
            return { data: null, error: "API kľúč pre Gemini nie je nastavený." };
        }
        const ai = new GoogleGenAI({ apiKey });

        const imagePart = {
            inlineData: {
                data: base64ImageData,
                mimeType: mimeType,
            },
        };

        const textPart = {
            text: prompt,
        };
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [imagePart, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        const imagePartResponse = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

        if (imagePartResponse && imagePartResponse.inlineData) {
            return { data: imagePartResponse.inlineData.data, error: null };
        } else {
            const textResponse = response.text;
            console.warn("Gemini API did not return an image. Text response:", textResponse);
            const safetyFeedback = response.candidates?.[0]?.safetyRatings;
            if (safetyFeedback?.some(r => r.blocked)) {
                 console.warn('Request was blocked due to safety ratings:', safetyFeedback);
                 return { data: null, error: "The image could not be generated due to safety policies. Please try a different prompt." };
            }
            return { data: null, error: textResponse || "The model did not return an image. This can be due to a safety policy violation or an unclear prompt." };
        }

    } catch (error: any) {
        console.error('Error editing image with Gemini API:', error);
        return { data: null, error: error.message || "An unexpected error occurred while editing the image." };
    }
};