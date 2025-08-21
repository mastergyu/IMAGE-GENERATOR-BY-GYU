import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { Gallery } from './components/Gallery';
import type { GenerationOptions, GeneratedImage } from './types';
import { describeImage, generateImages } from './services/geminiService';
import { convertFileToBase64 } from './utils/file';

const App: React.FC = () => {
    const [apiKey, setApiKey] = useState<string>('');
    const [isKeySaved, setIsKeySaved] = useState<boolean>(false);
    const [options, setOptions] = useState<GenerationOptions>({
        model: 'imagen-3.0-generate-002',
        aspectRatio: '1:1',
        imageSize: '1024',
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
    });
    const [prompt, setPrompt] = useState<string>('');
    const [referenceImage, setReferenceImage] = useState<File | null>(null);
    const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const storedApiKey = localStorage.getItem('gemini-api-key');
        if (storedApiKey) {
            setApiKey(storedApiKey);
            setIsKeySaved(true);
        }
    }, []);

    const handleGenerate = useCallback(async (currentPrompt: string) => {
        if (!isKeySaved || !apiKey) {
            setError('Please enter and save your API key.');
            return;
        }
        if (!currentPrompt && !referenceImage) {
            setError('Please provide a prompt or a reference image.');
            return;
        }
        
        setError(null);
        setIsLoading(true);
        setGeneratedImages([]);

        try {
            let finalPrompt = currentPrompt;
            if (referenceImage) {
                setLoadingMessage('Analyzing reference image...');
                const base64Image = await convertFileToBase64(referenceImage);
                const imageDescription = await describeImage(apiKey, base64Image, referenceImage.type);
                finalPrompt = `Based on an image of: ${imageDescription}. ${currentPrompt}`;
            }

            setLoadingMessage('Generating images...');
            const images = await generateImages(apiKey, finalPrompt, options);

            const newGeneratedImages: GeneratedImage[] = images.map((base64) => ({
                id: self.crypto.randomUUID(),
                base64,
                originalPrompt: finalPrompt,
                mimeType: options.outputMimeType,
            }));
            setGeneratedImages(newGeneratedImages);
        } catch (e) {
            console.error(e);
            setError(e instanceof Error ? e.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    }, [apiKey, isKeySaved, referenceImage, options]);

    const handleRefine = useCallback(async (originalPrompt: string, refinementInstruction: string) => {
        const refinedPrompt = `${originalPrompt}. Refinement instruction: ${refinementInstruction}.`;
        await handleGenerate(refinedPrompt);
    }, [handleGenerate]);

    return (
        <div className="min-h-screen flex flex-col bg-brand-bg font-sans">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-8">
                <div className="lg:w-1/3 xl:w-1/4 flex-shrink-0">
                    <ControlPanel
                        apiKey={apiKey}
                        setApiKey={setApiKey}
                        isKeySaved={isKeySaved}
                        setIsKeySaved={setIsKeySaved}
                        prompt={prompt}
                        setPrompt={setPrompt}
                        options={options}
                        setOptions={setOptions}
                        referenceImage={referenceImage}
                        setReferenceImage={setReferenceImage}
                        onGenerate={() => handleGenerate(prompt)}
                        isLoading={isLoading}
                    />
                </div>
                <div className="lg:w-2/3 xl:w-3/4 flex-grow">
                    {error && (
                        <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative mb-6" role="alert">
                            <strong className="font-bold">Error: </strong>
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}
                    <Gallery 
                        images={generatedImages} 
                        onRefine={handleRefine} 
                        isLoading={isLoading} 
                        loadingMessage={loadingMessage} 
                    />
                </div>
            </main>
        </div>
    );
};

export default App;