
import React from 'react';
import { GeneratedImageCard } from './GeneratedImageCard';
import type { GeneratedImage } from '../types';
import { ImageIcon } from './icons/ImageIcon';

interface GalleryProps {
    images: GeneratedImage[];
    onRefine: (originalPrompt: string, refinement: string) => void;
    isLoading: boolean;
    loadingMessage: string;
}

export const Gallery: React.FC<GalleryProps> = ({ images, onRefine, isLoading, loadingMessage }) => {
    if (isLoading) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center bg-brand-dark/30 rounded-xl border-2 border-dashed border-blue-800/50 p-12 text-center">
                <div className="w-12 h-12 border-4 border-t-brand-secondary border-blue-900 rounded-full animate-spin mb-4"></div>
                <h3 className="text-xl font-semibold text-blue-200 animate-pulse-fast">{loadingMessage || 'Generating...'}</h3>
                <p className="mt-1 text-sm text-blue-400">Please wait a moment.</p>
            </div>
        );
    }

    if (images.length === 0) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center bg-brand-dark/30 rounded-xl border-2 border-dashed border-blue-800/50 p-12 text-center">
                <ImageIcon className="h-16 w-16 text-blue-700 mb-4" />
                <h3 className="text-xl font-semibold text-blue-200">Your generated images will appear here</h3>
                <p className="mt-1 text-sm text-blue-400">Use the control panel to start creating.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {images.map((image) => (
                <GeneratedImageCard key={image.id} image={image} onRefine={onRefine} />
            ))}
        </div>
    );
};