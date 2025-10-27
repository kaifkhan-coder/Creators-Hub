import React from 'react';
import type { Platform } from '../types';

interface SidebarProps {
  platforms: Platform[];
  selectedPlatform: Platform;
  onSelectPlatform: (platform: Platform) => void;
}

const ExternalLinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
);


export const Sidebar: React.FC<SidebarProps> = ({ platforms, selectedPlatform, onSelectPlatform }) => {
  return (
    <aside className="bg-gray-900/80 backdrop-blur-sm md:w-64 p-4 border-b-2 md:border-b-0 md:border-r-2 border-gray-700">
      <h1 className="text-2xl font-bold text-white mb-6 hidden md:block">Creator's Hub <span className="text-purple-400">AI</span></h1>
      <nav>
        <ul className="flex flex-row md:flex-col gap-2">
          {platforms.map((platform) => (
            <li key={platform.id}>
              <div
                onClick={() => onSelectPlatform(platform)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectPlatform(platform)}
                role="button"
                tabIndex={0}
                aria-label={`Select ${platform.name}`}
                className={`w-full flex items-center justify-between gap-3 p-3 rounded-lg text-left text-lg font-medium transition-all duration-300 ease-in-out transform hover:scale-105 cursor-pointer ${
                  selectedPlatform.id === platform.id
                    ? `bg-gray-700/50 text-white border-l-4 ${platform.color}`
                    : `text-gray-400 hover:text-white ${platform.color}`
                }`}
              >
                <div className="flex items-center gap-3">
                  <platform.icon className="w-6 h-6 flex-shrink-0" />
                  <span className="hidden md:inline">{platform.name}</span>
                </div>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`Open ${platform.name} in a new tab`}
                  className="hidden md:inline-block p-1 rounded-full text-gray-500 hover:text-white hover:bg-gray-600/50 transition-all transform hover:rotate-12"
                >
                  <ExternalLinkIcon />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
