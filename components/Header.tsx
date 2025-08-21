import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="bg-brand-dark/50 backdrop-blur-sm border-b border-blue-900/50 p-4 shadow-lg sticky top-0 z-10">
            <div className="container mx-auto text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                    GYU IMAGE STUDIO
                </h1>
            </div>
        </header>
    );
};