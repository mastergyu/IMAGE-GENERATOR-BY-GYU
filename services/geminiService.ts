import { GoogleGenAI } from "@google/genai";
import type { GenerationOptions, ImageModel } from "../types";

/**
 * Describes an image using a multimodal model to generate a text prompt.
 * @param apiKey The user's Google AI API key.
 * @param base64Image The base64 encoded image string.
 * @param mimeType The MIME type of the image.
 * @returns A text description of the image.
 */
export const describeImage = async (apiKey: string, base64Image: string, mimeType: string): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: mimeType,
                            data: base64Image,
                        },
                    },
                    { text: 'Describe this image in detail for an AI image generation prompt. Focus on objects, style, colors, and composition.' }
                ],
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error describing image:", error);
        throw new Error("Failed to analyze the reference image. The API key might be invalid or the service is unavailable.");
    }
};

/**
 * Generates images based on a text prompt and generation options.
 * @param apiKey The user's Google AI API key.
 * @param prompt The text prompt for image generation.
 * @param options The generation options.
 * @returns An array of base64 encoded image strings.
 */
export const generateImages = async (apiKey: string, prompt: string, options: GenerationOptions): Promise<string[]> => {
    if (options.model.startsWith('gemini')) {
        throw new Error(`The selected model, '${options.model}', does not support image generation. Please select an 'Imagen' model.`);
    }

    try {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateImages({
            model: options.model as ImageModel,
            prompt: prompt,
            config: {
                numberOfImages: options.numberOfImages,
                outputMimeType: options.outputMimeType,
                aspectRatio: options.aspectRatio,
                // The sampleImageSize parameter is used by services like AI Studio.
                sampleImageSize: parseInt(options.imageSize, 10),
            } as any, // Using 'as any' to include potentially undocumented parameters.
        });

        if (!response.generatedImages || response.generatedImages.length === 0) {
            throw new Error("The model did not return any images. Try a different prompt.");
        }

        return response.generatedImages.map(img => img.image.imageBytes);
    } catch (error) {
        console.error("Error generating images:", error);
        if (error instanceof Error) {
            const errorMessage = error.message.toLowerCase();
            if (errorMessage.includes("429") || errorMessage.includes("rate limit")) {
              throw new Error("API rate limit exceeded. Please wait a moment and try again.");
            }
            if (errorMessage.includes("api key")) {
                throw new Error("Your API key is not valid. Please ensure it is configured correctly.");
            }
            if (errorMessage.includes("model") && (errorMessage.includes("not found") || errorMessage.includes("permission denied"))) {
                 throw new Error(`The selected model '${options.model}' may not be available or you may not have access to it.`);
            }
             // Pass through a more generic but still informative part of the API error.
            const apiErrorMatch = error.message.match(/\[\d{3}\s\w+\]\s(.*)/);
            if (apiErrorMatch && apiErrorMatch[1]) {
                throw new Error(`API Error: ${apiErrorMatch[1]}`);
            }
            throw new Error(error.message);
        }
        throw new Error("An unknown error occurred while generating images.");
    }
};