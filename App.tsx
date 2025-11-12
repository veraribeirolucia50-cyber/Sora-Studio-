import React, { useState, useEffect, useCallback } from 'react';
import { Model } from './types';
import { MODELS } from './constants';
import Header from './components/Header';
import MediaDisplay from './components/VideoDisplay';
import ApiKeySelector from './components/ApiKeySelector';
import PromptInput from './components/PromptInput';
import SettingsPanel from './components/SettingsPanel';
import { useTheme } from './hooks/useTheme';
import { generateVideo, generateImages } from './services/geminiService';

// This is a global type from the environment, we declare it here to satisfy TypeScript
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
  interface Window {
    // FIX: Made aistudio optional to fix "All declarations of 'aistudio' must have identical modifiers" error.
    aistudio?: AIStudio;
  }
}

export type GenerationType = 'video' | 'image';

export default function App() {
  const [prompt, setPrompt] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<Model>(MODELS[0]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [videoUrls, setVideoUrls] = useState<string[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [apiKeySelected, setApiKeySelected] = useState<boolean | null>(null);
  const [generationType, setGenerationType] = useState<GenerationType>('video');
  const [quantity, setQuantity] = useState<number>(1);
  
  useTheme();

  const loadingMessages = [
    "Warming up the AI's imagination...",
    "Translating your words into pixels...",
    "Choreographing digital actors...",
    "Rendering the first few frames...",
    "This can take a few minutes, good things come to those who wait.",
    "Finalizing the video masterpiece...",
    "Almost there, adding the finishing touches..."
  ];

  useEffect(() => {
    setLoadingMessage(loadingMessages[0]);
  }, []);

  useEffect(() => {
    const checkApiKey = async () => {
      if (window.aistudio) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setApiKeySelected(hasKey);
      } else {
        setApiKeySelected(false);
      }
    };
    checkApiKey();
  }, []);

  useEffect(() => {
    let intervalId: number;
    if (isLoading) {
      intervalId = window.setInterval(() => {
        setLoadingMessage(prev => {
          const currentIndex = loadingMessages.indexOf(prev);
          const nextIndex = (currentIndex + 1) % loadingMessages.length;
          return loadingMessages[nextIndex];
        });
      }, 3000);
    }
    return () => clearInterval(intervalId);
  }, [isLoading, loadingMessages]);

  const handleGenerationTypeChange = (type: GenerationType) => {
    setGenerationType(type);
    setVideoUrls([]);
    setImageUrls([]);
    setError(null);
    if (type === 'image') {
      const imageModel = MODELS.find(m => m.imageModel);
      setSelectedModel(imageModel || MODELS[0]); 
      if (quantity > 4) { // Assuming max 4 images
        setQuantity(1);
      }
    }
  };

  const handleApiKeySelected = () => {
    setApiKeySelected(true);
  };
  
  const handleSend = useCallback(async () => {
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setVideoUrls([]);
    setImageUrls([]);
    setError(null);
    setLoadingMessage(loadingMessages[0]);

    try {
      if (generationType === 'video') {
        const promises = Array.from({ length: quantity }, () => generateVideo(prompt, selectedModel.geminiModel));
        const urls = await Promise.all(promises);
        setVideoUrls(urls);
      } else {
        const imageModel = selectedModel.imageModel;
        if (!imageModel) {
            throw new Error(`Model ${selectedModel.name} does not support image generation.`);
        }
        const urls = await generateImages(prompt, imageModel, quantity);
        setImageUrls(urls);
      }
    } catch (e: any) {
      const errorMessage = e.message || 'An unknown error occurred.';
      setError(errorMessage);
      console.error(e);
      if (errorMessage.includes('Requested entity was not found.')) {
        setError("API Key is invalid. Please select a valid API key.");
        setApiKeySelected(false);
      }
    } finally {
      setIsLoading(false);
    }
  }, [prompt, selectedModel, isLoading, generationType, quantity, loadingMessages]);

  if (apiKeySelected === null) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-gray-900 dark:text-white">Loading...</div>
      </div>
    );
  }

  if (!apiKeySelected) {
    return <ApiKeySelector onKeySelected={handleApiKeySelected} />;
  }

  const filteredModels = generationType === 'image'
    ? MODELS.filter(m => m.imageModel)
    : MODELS;

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-6 w-full">
        <MediaDisplay 
          mediaType={generationType}
          videoUrls={videoUrls}
          imageUrls={imageUrls}
          isLoading={isLoading} 
          loadingMessage={loadingMessage} 
          error={error} 
        />
      </main>
      <footer className="sticky bottom-0 left-0 right-0 bg-gray-100/80 dark:bg-gray-900/80 backdrop-blur-sm p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-3xl mx-auto">
          <PromptInput
            prompt={prompt}
            onPromptChange={setPrompt}
            onSend={handleSend}
            isLoading={isLoading}
          />
          <div className="mt-3 flex justify-center items-center gap-4">
              <SettingsPanel
                  models={filteredModels}
                  selectedModel={selectedModel}
                  onSelectModel={setSelectedModel}
                  generationType={generationType}
                  setGenerationType={handleGenerationTypeChange}
                  quantity={quantity}
                  setQuantity={setQuantity}
                  isLoading={isLoading}
              />
          </div>
        </div>
      </footer>
    </div>
  );
}