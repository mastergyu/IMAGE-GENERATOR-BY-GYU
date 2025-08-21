export type ImageSize = '1024' | '2048';
export type OutputMimeType = 'image/jpeg' | 'image/png';

export type ImageModel = 
    | 'gemini-2.5-flash'
    | 'imagen-3.0-generate-002'
    // The following models may require special access and are speculative identifiers.
    | 'imagen-4.0-generate-001'
    | 'imagen-4.0-ultra-001'
    | 'imagen-4.0-fast-001';


export interface GenerationOptions {
    model: ImageModel;
    aspectRatio: '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
    imageSize: ImageSize;
    numberOfImages: number;
    outputMimeType: OutputMimeType;
}

export interface GeneratedImage {
    id: string;
    base64: string;
    originalPrompt: string;
    mimeType: OutputMimeType;
}

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';