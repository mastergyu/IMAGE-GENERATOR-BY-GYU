
import React from 'react';

interface SpinnerProps {
    message?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ message }) => {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-50">
            <div className="w-16 h-16 border-4 border-t-brand-secondary border-blue-900 rounded-full animate-spin"></div>
            {message && <p className="mt-4 text-lg text-blue-200 animate-pulse-fast">{message}</p>}
        </div>
    );
};
