import React, { useState, useCallback, useEffect } from 'react';
import type { GenerationOptions, ImageSize, ImageModel, OutputMimeType } from '../types';
import { ASPECT_RATIOS, IMAGE_SIZES, NUM_IMAGES_OPTIONS, IMAGE_MODELS, OUTPUT_FORMATS } from '../constants';
import { ImagePreview } from './ImagePreview';
import { UploadIcon } from './icons/UploadIcon';

interface ControlPanelProps {
    apiKey: string;
    setApiKey: (key: string) => void;
    isKeySaved: boolean;
    setIsKeySaved: (saved: boolean) => void;
    prompt: string;
    setPrompt: (prompt: string) => void;
    options: GenerationOptions;
    setOptions: (options: GenerationOptions) => void;
    referenceImage: File | null;
    setReferenceImage: (file: File | null) => void;
    onGenerate: () => void;
    isLoading: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
    apiKey,
    setApiKey,
    isKeySaved,
    setIsKeySaved,
    prompt,
    setPrompt,
    options,
    setOptions,
    referenceImage,
    setReferenceImage,
    onGenerate,
    isLoading,
}) => {
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    useEffect(() => {
        if (!referenceImage) {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
                setPreviewUrl(null);
            }
            return;
        }

        const objectUrl = URL.createObjectURL(referenceImage);
        setPreviewUrl(objectUrl);

        return () => URL.revokeObjectURL(objectUrl);
    }, [referenceImage, previewUrl]);
    
    const handleSaveKey = () => {
        if (apiKey.trim()) {
            localStorage.setItem('gemini-api-key', apiKey.trim());
            setIsKeySaved(true);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setReferenceImage(file);
        }
    };

    const handleRemoveImage = useCallback(() => {
        setReferenceImage(null);
    }, [setReferenceImage]);
    
    const updateOption = <K extends keyof GenerationOptions,>(key: K, value: GenerationOptions[K]) => {
        setOptions({ ...options, [key]: value });
    };

    return (
        <div className="bg-brand-dark/60 p-5 rounded-xl shadow-2xl border border-blue-800/50 space-y-6 sticky top-24">
            <div className="space-y-2">
                 <label htmlFor="api-key" className="block text-sm font-medium text-blue-300">
                    API Key
                </label>
                <div className="flex gap-2">
                    <input
                        id="api-key"
                        type="password"
                        className="flex-grow w-full bg-brand-bg/70 border border-blue-900 rounded-lg p-2.5 text-white placeholder-gray-400 focus:ring-2 focus:ring-brand-secondary focus:border-brand-secondary transition duration-200"
                        placeholder="Enter your API key"
                        value={apiKey}
                        onChange={(e) => {
                            setApiKey(e.target.value);
                            setIsKeySaved(false);
                        }}
                    />
                    <button onClick={handleSaveKey} disabled={isKeySaved || !apiKey.trim()} className="bg-brand-secondary text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        {isKeySaved ? 'Saved' : 'Save'}
                    </button>
                </div>
            </div>

            <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-blue-300 mb-2">
                    Prompt
                </label>
                <textarea
                    id="prompt"
                    rows={5}
                    className="w-full bg-brand-bg/70 border border-blue-900 rounded-lg p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-brand-secondary focus:border-brand-secondary transition duration-200"
                    placeholder="e.g., A cinematic shot of a chrome robot holding a red skateboard..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-blue-300 mb-2">Reference Image (Optional)</label>
                {previewUrl ? (
                    <ImagePreview src={previewUrl} onRemove={handleRemoveImage} />
                ) : (
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-blue-800 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                            <UploadIcon className="mx-auto h-12 w-12 text-blue-500" />
                            <div className="flex text-sm text-gray-400">
                                <label
                                    htmlFor="file-upload"
                                    className="relative cursor-pointer bg-brand-bg rounded-md font-medium text-brand-secondary hover:text-brand-light focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-brand-bg focus-within:ring-brand-secondary"
                                >
                                    <span>Upload a file</span>
                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
                                </label>
                                <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                        </div>
                    </div>
                )}
            </div>
            
            <div>
                 <label htmlFor="model" className="block text-sm font-medium text-blue-300 mb-2">Model</label>
                 <select 
                    id="model" 
                    value={options.model} 
                    onChange={(e) => updateOption('model', e.target.value as ImageModel)} 
                    className="w-full bg-brand-bg/70 border border-blue-900 rounded-lg p-2.5 text-white focus:ring-brand-secondary focus:border-brand-secondary transition duration-200"
                >
                    {IMAGE_MODELS.map(model => <option key={model.value} value={model.value}>{model.label}</option>)}
                </select>
            </div>

            <div>
                <label htmlFor="imageSize" className="block text-sm font-medium text-blue-300 mb-2">Image Size</label>
                <select 
                    id="imageSize" 
                    value={options.imageSize} 
                    onChange={(e) => updateOption('imageSize', e.target.value as ImageSize)} 
                    className="w-full bg-brand-bg/70 border border-blue-900 rounded-lg p-2.5 text-white focus:ring-brand-secondary focus:border-brand-secondary transition duration-200"
                >
                    {IMAGE_SIZES.map(size => <option key={size.value} value={size.value}>{size.label}</option>)}
                </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor="aspectRatio" className="block text-sm font-medium text-blue-300 mb-2">Aspect Ratio</label>
                    <select id="aspectRatio" value={options.aspectRatio} onChange={(e) => updateOption('aspectRatio', e.target.value as GenerationOptions['aspectRatio'])} className="w-full bg-brand-bg/70 border border-blue-900 rounded-lg p-2.5 text-white focus:ring-brand-secondary focus:border-brand-secondary transition duration-200">
                        {ASPECT_RATIOS.map(ratio => <option key={ratio.value} value={ratio.value}>{ratio.label}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="numberOfImages" className="block text-sm font-medium text-blue-300 mb-2"># of Images</label>
                    <select id="numberOfImages" value={options.numberOfImages} onChange={(e) => updateOption('numberOfImages', parseInt(e.target.value, 10))} className="w-full bg-brand-bg/70 border border-blue-900 rounded-lg p-2.5 text-white focus:ring-brand-secondary focus:border-brand-secondary transition duration-200">
                        {NUM_IMAGES_OPTIONS.map(num => <option key={num} value={num}>{num}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="outputFormat" className="block text-sm font-medium text-blue-300 mb-2">Output Format</label>
                    <select 
                        id="outputFormat" 
                        value={options.outputMimeType} 
                        onChange={(e) => updateOption('outputMimeType', e.target.value as OutputMimeType)} 
                        className="w-full bg-brand-bg/70 border border-blue-900 rounded-lg p-2.5 text-white focus:ring-brand-secondary focus:border-brand-secondary transition duration-200"
                    >
                        {OUTPUT_FORMATS.map(format => <option key={format.value} value={format.value}>{format.label}</option>)}
                    </select>
                </div>
            </div>

            <button
                onClick={onGenerate}
                disabled={isLoading || (!prompt && !referenceImage)}
                className="w-full bg-gradient-to-r from-brand-secondary to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform transition-all duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed disabled:saturate-50"
            >
                {isLoading ? 'Generating...' : 'Generate'}
            </button>
        </div>
    );
};