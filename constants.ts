import type { AspectRatio, ImageSize, ImageModel, OutputMimeType } from './types';

export const IMAGE_MODELS: { value: ImageModel; label: string }[] = [
    { value: 'imagen-3.0-generate-002', label: 'Imagen 3' },
    { value: 'imagen-4.0-generate-001', label: 'Imagen 4' },
    { value: 'imagen-4.0-ultra-001', label: 'Imagen 4 Ultra' },
    { value: 'imagen-4.0-fast-001', label: 'Imagen 4 Fast' },
    { value: 'gemini-2.5-flash', label: 'Gemini 2.0 Flash Preview' },
];

export const ASPECT_RATIOS: { value: AspectRatio; label: string }[] = [
    { value: '1:1', label: 'Square (1:1)' },
    { value: '16:9', label: 'Widescreen (16:9)' },
    { value: '9:16', label: 'Portrait (9:16)' },
    { value: '4:3', label: 'Landscape (4:3)' },
    { value: '3:4', label: 'Tall (3:4)' },
];

export const IMAGE_SIZES: { value: ImageSize; label: string }[] = [
    { value: '1024', label: '1K (1024px)' },
    { value: '2048', label: '2K (2048px)' },
];

export const OUTPUT_FORMATS: { value: OutputMimeType; label: string }[] = [
    { value: 'image/jpeg', label: 'JPG' },
    { value: 'image/png', label: 'PNG' },
];

export const NUM_IMAGES_OPTIONS: number[] = [1, 2, 3, 4];