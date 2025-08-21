import React, { useState } from 'react';
import type { GeneratedImage } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface GeneratedImageCardProps {
    image: GeneratedImage;
    onRefine: (originalPrompt: string, refinement: string) => void;
}

export const GeneratedImageCard: React.FC<GeneratedImageCardProps> = ({ image, onRefine }) => {
    const [refineInstruction, setRefineInstruction] = useState('');
    const [isRefining, setIsRefining] = useState(false);
    
    const extension = image.mimeType === 'image/png' ? 'png' : 'jpg';
    const imageUrl = `data:${image.mimeType};base64,${image.base64}`;
    
    const handleRefineClick = () => {
        if (!refineInstruction.trim()) return;
        setIsRefining(true);
        onRefine(image.originalPrompt, refineInstruction);
        // The parent component's isLoading state will handle the visual feedback
    };

    return (
        <div className="bg-brand-dark/60 rounded-xl overflow-hidden shadow-lg border border-blue-900/50 flex flex-col animate-[fadeIn_0.5s_ease-in-out]">
            <div className="relative group">
                <img src={imageUrl} alt="Generated art" className="w-full h-auto object-cover" />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                        href={imageUrl}
                        download={`ai-image-${image.id}.${extension}`}
                        className="bg-black/60 backdrop-blur-sm text-white p-2 rounded-full hover:bg-brand-secondary transition-colors"
                        aria-label="Download image"
                    >
                        <DownloadIcon className="w-5 h-5" />
                    </a>
                </div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                 <label htmlFor={`refine-${image.id}`} className="block text-sm font-medium text-blue-300 mb-2">
                    Refine
                </label>
                <div className="flex-grow flex items-end gap-2">
                     <textarea
                        id={`refine-${image.id}`}
                        rows={2}
                        value={refineInstruction}
                        onChange={(e) => setRefineInstruction(e.target.value)}
                        className="w-full bg-brand-bg/70 border border-blue-900 rounded-lg p-2 text-white placeholder-gray-400 focus:ring-2 focus:ring-brand-secondary focus:border-brand-secondary transition duration-200 resize-none"
                        placeholder="e.g., Make the skateboard blue..."
                    />
                    <button
                        onClick={handleRefineClick}
                        disabled={isRefining || !refineInstruction}
                        className="bg-brand-secondary text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed h-full"
                    >
                        Go
                    </button>
                </div>
            </div>
        </div>
    );
};