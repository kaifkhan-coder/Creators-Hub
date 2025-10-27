
import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { generateContentForPlatform } from './services/geminiService';
import { PLATFORMS } from './constants';
import type { Platform } from './types';

const App: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>(PLATFORMS[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSelectPlatform = (platform: Platform) => {
    setSelectedPlatform(platform);
    setGeneratedContent('');
    setError(null);
  };

  const handleGenerate = useCallback(async (prompt: string) => {
    if (!prompt.trim()) {
      setError('Prompt cannot be empty.');
      return;
    }

    setIsLoading(true);
    setGeneratedContent('');
    setError(null);

    try {
      const content = await generateContentForPlatform(selectedPlatform, prompt);
      setGeneratedContent(content);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedPlatform]);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900 text-gray-100">
      <Sidebar
        platforms={PLATFORMS}
        selectedPlatform={selectedPlatform}
        onSelectPlatform={handleSelectPlatform}
      />
      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-hidden">
        <MainContent
          key={selectedPlatform.id}
          platform={selectedPlatform}
          onGenerate={handleGenerate}
          isLoading={isLoading}
          content={generatedContent}
          error={error}
        />
      </main>
    </div>
  );
};

export default App;
