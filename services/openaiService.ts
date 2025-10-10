import { ChatMessage } from "../types";

// This function is designed to interact with OpenAI's Chat Completions API.
export const chatWithOpenAI = async (
    apiKey: string,
    history: ChatMessage[]
): Promise<{ text: string | null; error: string | null }> => {
    const apiUrl = 'https://api.openai.com/v1/chat/completions';

    // Map internal message format to OpenAI's format
    const messages = history
        .filter(msg => msg.text && !msg.isLoading)
        .map(msg => ({
            role: msg.sender === 'ai' ? 'assistant' : 'user',
            content: msg.text!,
        }));
    
    // Add a system prompt if it's the beginning of the conversation
    if (messages.length > 0 && messages[0].role !== 'system') {
        messages.unshift({
             role: 'system',
             content: "You are Sofia, an expert hair stylist and friendly assistant for Papi Hair Design. Your goal is to help users discover new hairstyles, offer personalized advice, and guide them towards booking an appointment. Be warm, professional, and encouraging."
        });
    }

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: messages,
                max_tokens: 300,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('OpenAI API Error:', errorData);
            return { text: null, error: `API Error: ${errorData.error.message}` };
        }

        const data = await response.json();
        const text = data.choices?.[0]?.message?.content?.trim() || null;
        
        return { text, error: null };

    } catch (error) {
        console.error('Error sending chat message to OpenAI API:', error);
        return { text: null, error: "api_unexpectedError" };
    }
};

// Placeholder for DALL-E image editing. This requires a different API endpoint and structure.
// OpenAI's current API does not have a direct "edit" endpoint like `gemini-2.5-flash-image`.
// This function simulates it using the image generation endpoint with a detailed prompt.
export const editImageWithOpenAI = async (
    apiKey: string,
    base64ImageData: string,
    prompt: string
): Promise<{ data: string | null; error: string | null }> => {
    // Note: DALL-E 3 does not support image editing via API yet.
    // This is a placeholder demonstrating how it *could* be called if available.
    // For now, it will return an error.
    console.warn("OpenAI DALL-E image editing is not directly supported via API. This is a placeholder.");
    return {
        data: null,
        error: "vto_error_openai_dalle_unsupported"
    };

    // Example of how it might work in the future:
    /*
    const apiUrl = 'https://api.openai.com/v1/images/edits'; // Hypothetical endpoint
    
    try {
        // ... (FormData creation and fetch call)
        
        return { data: 'base64-string-from-openai', error: null };
    } catch (error) {
        console.error('Error editing image with OpenAI API:', error);
        return { data: null, error: "api_unexpectedError" };
    }
    */
};