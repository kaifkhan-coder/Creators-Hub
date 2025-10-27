
import React, { useState } from 'react';
import type { Platform } from '../types';

interface MainContentProps {
  platform: Platform;
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
  content: string;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center h-full">
        <svg className="animate-spin h-12 w-12 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    </div>
);

export const MainContent: React.FC<MainContentProps> = ({ platform, onGenerate, isLoading, content, error }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(prompt);
  };

  const handleSuggestionClick = () => {
    const suggestion = platform.promptSuggestion;
    setPrompt(suggestion);
    onGenerate(suggestion);
  };

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto animate-fadeInSlideUp">
      <header className="mb-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h2 className="text-4xl font-extrabold text-white flex items-center gap-3">
            <platform.icon className="w-10 h-10" />
            <span>{platform.name} Content Generator</span>
            </h2>
            <p className="text-gray-400 mt-2 text-lg">
            Generate high-quality content for your {platform.name} audience.
            </p>
        </div>
        <a
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white transition-all duration-200"
            aria-label={`Visit ${platform.name} (opens in a new tab)`}
        >
            <span>Visit Platform</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
        </a>
      </header>

      <div className="bg-gray-800 rounded-xl shadow-lg p-6 flex-grow flex flex-col">
        <form onSubmit={handleSubmit} className="mb-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={platform.placeholder}
            className="w-full h-32 p-4 bg-gray-900/50 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:outline-none transition resize-none"
            disabled={isLoading}
            aria-label="Content prompt"
          />
          <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-4">
             <button
              type="button"
              onClick={handleSuggestionClick}
              disabled={isLoading}
              className="w-full sm:w-auto text-left text-sm text-purple-300 hover:text-purple-200 disabled:opacity-50 transition"
            >
              Try: "<em>{platform.promptSuggestion}</em>"
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full sm:w-auto px-8 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-800 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 ${platform.color.replace('hover:bg-', 'bg-').replace('/20', '')} ${isLoading ? 'animate-pulse' : ''}`}
            >
              {isLoading ? 'Generating...' : 'Generate'}
            </button>
          </div>
        </form>

        <div className="mt-4 flex-grow bg-gray-900/50 rounded-lg p-4 min-h-[200px] overflow-y-auto relative">
          {isLoading && <LoadingSpinner />}
          {error && (
            <div className="animate-fadeInSlideUp bg-red-500/10 border border-red-500 text-red-300 rounded-lg p-4">
              <p className="font-bold">Error</p>
              <p>{error}</p>
            </div>
          )}
          {content && (
            <div key={content} className="text-gray-200 whitespace-pre-wrap leading-relaxed animate-fadeInSlideUp">
                {content}
            </div>
          )}
           {!isLoading && !content && !error && (
            <div className="flex items-center justify-center h-full text-gray-500">
                Your generated content will appear here.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
