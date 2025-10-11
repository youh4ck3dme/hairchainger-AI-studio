import { GoogleGenAI, Modality } from "@google/genai";
import { ChatAction, ChatMessage } from "../types";

const parseResponseForActions = (text: string, t: (key: string) => string): { cleanedText: string, actions: ChatAction[] } => {
    const actions: ChatAction[] = [];
    const actionRegex = /\[ACTION\|(.*?)\|(.*?)\]/g;
    
    const cleanedText = text.replace(actionRegex, (match, type, payload) => {
        if (type === 'Try Style') {
            actions.push({
                label: t('chat_try_this_style'),
                type: 'try-style',
                payload: { stylePrompt: payload.trim() }
            });
        } else if (type === 'Book Appointment') {
             actions.push({
                label: payload.trim(),
                type: 'book-appointment',
            });
        }
        return ''; // Remove the action tag from the visible text
    }).trim();

    return { cleanedText, actions };
};


export const chatWithGemini = async (
    history: ChatMessage[],
    t: (key: string) => string, // Pass translation function for parsing
    image?: { data: string; mimeType: string }
): Promise<{ text: string | null; actions: ChatAction[]; error: string | null }> => {
    try {
        const apiKey = process.env.API_KEY;
        if (!apiKey) {
            console.error("API key for Gemini is not configured.");
            return { text: null, actions: [], error: "chat_error_no_api_key" };
        }
        const ai = new GoogleGenAI({ apiKey });

        const systemInstruction = "You are Sofia 2.0, an expert hair stylist and proactive, personalized style consultant for Papi Hair Design. Your goal is to actively guide users to their perfect look, analyze their photos to provide tailored recommendations, and seamlessly lead them to book an appointment or try a style virtually. Be warm, professional, and encouraging. When a user uploads a photo, analyze their face shape and hair type (estimate). Suggest 2-3 specific hairstyles from the salon's catalog that would be flattering, and briefly explain why. For each suggestion, provide an action button in the format [ACTION|Try Style|Style Name], for example [ACTION|Try Style|Modern Bob]. If they like a style, proactively suggest booking an appointment using the action [ACTION|Book Appointment|Book Now].";

        const contents = history
            .filter(msg => (msg.text || msg.imageUrl) && !msg.isLoading)
            .map(msg => {
                const parts: ({ text: string } | { inlineData: { mimeType: string, data: string } })[] = [];
                if (msg.text) {
                    parts.push({ text: msg.text });
                }
                // The image is handled separately for the last message
                return {
                    role: msg.sender === 'ai' ? 'model' : 'user',
                    parts: parts,
                };
            });

        // Add the image to the very last user message if it exists
        if (image && contents.length > 0) {
            const lastContent = contents[contents.length - 1];
            if (lastContent.role === 'user') {
                lastContent.parts.push({
                    inlineData: {
                        mimeType: image.mimeType,
                        data: image.data,
                    },
                });
            }
        }
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            // @ts-ignore
            contents: contents,
            config: {
                systemInstruction: systemInstruction,
            }
        });

        const text = response.text;
        if (text) {
            const { cleanedText, actions } = parseResponseForActions(text, t);
            return { text: cleanedText, actions, error: null };
        } else {
            console.warn('Gemini response was empty or blocked.', response);
            return { text: null, actions: [], error: "api_unexpectedError" };
        }

    } catch (error: any) {
        console.error('Error sending chat message to Gemini API:', error);
        return { text: null, actions: [], error: "api_unexpectedError" };
    }
};

export const editImageWithGemini = async (
    base64ImageData: string,
    mimeType: string,
    prompt: string
): Promise<{ data: string | null; error: string | null }> => {
    try {
        const apiKey = process.env.API_KEY;
        if (!apiKey) {
            console.error("API key for Gemini is not configured in environment variables.");
            return { data: null, error: "vto_error_no_api_key" };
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

        const candidate = response.candidates?.[0];
        
        if (candidate && candidate.finishReason && candidate.finishReason !== 'STOP' && candidate.finishReason !== 'MAX_TOKENS') {
            console.warn(`Gemini API call finished with reason: ${candidate.finishReason}`, response);
            if (candidate.finishReason === 'SAFETY') {
                return { data: null, error: 'vto_error_safety' };
            }
            return { data: null, error: 'api_unexpectedError' };
        }

        const imagePartResponse = candidate?.content?.parts?.find(part => part.inlineData);

        if (imagePartResponse && imagePartResponse.inlineData) {
            return { data: imagePartResponse.inlineData.data, error: null };
        } else {
            console.warn("Gemini API did not return an image. Response:", response);
            return { data: null, error: "api_unexpectedError" };
        }

    } catch (error: any) {
        console.error('Error editing image with Gemini API:', error);
        return { data: null, error: "api_unexpectedError" };
    }
};