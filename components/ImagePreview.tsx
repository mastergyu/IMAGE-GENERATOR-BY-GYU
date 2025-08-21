
import React from 'react';
import { CloseIcon } from './icons/CloseIcon';

interface ImagePreviewProps {
    src: string;
    onRemove: () => void;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({ src, onRemove }) => {
    return (
        <div className="relative group">
            <img src={src} alt="Reference preview" className="rounded-lg w-full h-auto object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 flex items-center justify-center">
                <button
                    onClick={onRemove}
                    className="absolute top-2 right-2 bg-black/50 rounded-full p-1.5 text-white hover:bg-red-600/80 focus:outline-none focus:ring-2 focus:ring-white transition-all duration-200 opacity-0 group-hover:opacity-100"
                    aria-label="Remove image"
                >
                    <CloseIcon className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
};
