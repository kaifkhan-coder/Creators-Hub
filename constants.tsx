
import React from 'react';
import type { Platform } from './types';

const YoutubeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const InstagramIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4 1.4-2.1 1.4H18s-1.4-1.4-2.8-2.8c0 0-4.2 5.6-11.2 5.6-2.8 0-4.2-1.4-4.2-1.4s2.8.7 4.2 0c-2.8-1.4-4.2-4.2-4.2-4.2s1.4.7 2.1 0c-2.1-2.1-2.8-5.6-2.8-5.6s4.2 2.8 8.4 2.8c-1.4-2.8.7-5.6 2.8-5.6.7 0 2.1 0 2.8.7.7-1.4 2.8-1.4 2.8-1.4Z" />
  </svg>
);

const SnapchatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 10.67c-1.67 0-3.15.84-4 2.17 1.28 1.67 2.99 2.83 5 2.83 2.01 0 3.72-1.17 5-2.83-1-1.33-2.5-2.17-4.17-2.17h-.83z" />
    <path d="M20.67 11.17c.01.16.03.33.03.5 0 5.52-4.48 10-10 10S2 17.19 2 11.67c0-.17.02-.34.03-.5h18.64z" />
    <path d="M16.5 6.5c0-1.93-1.57-3.5-3.5-3.5-1.76 0-3.22 1.3-3.45 3" />
  </svg>
);

export const PLATFORMS: Platform[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    icon: YoutubeIcon,
    color: 'hover:bg-red-600/20 border-red-500',
    promptSuggestion: 'a 10-minute video script about the history of video games',
    placeholder: 'e.g., Generate 5 video ideas for a cooking channel',
    url: 'https://www.youtube.com',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: InstagramIcon,
    color: 'hover:bg-pink-500/20 border-pink-500',
    promptSuggestion: '5 engaging captions for a travel photo in Paris',
    placeholder: 'e.g., Create a 7-day content plan for a fitness account',
    url: 'https://www.instagram.com',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: FacebookIcon,
    color: 'hover:bg-blue-600/20 border-blue-500',
    promptSuggestion: 'a feel-good story to share on a community page',
    placeholder: 'e.g., Write an announcement post for a new product launch',
    url: 'https://www.facebook.com',
  },
  {
    id: 'twitter',
    name: 'Twitter (X)',
    icon: TwitterIcon,
    color: 'hover:bg-gray-400/20 border-gray-400',
    promptSuggestion: 'a thread of 5 tweets about productivity hacks',
    placeholder: 'e.g., Generate three viral tweet ideas about AI',
    url: 'https://www.twitter.com',
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    icon: SnapchatIcon,
    color: 'hover:bg-yellow-400/20 border-yellow-300',
    promptSuggestion: 'a short, fun script for a 30-second Spotlight video',
    placeholder: 'e.g., Create a storyboard for a 10-second Snap story',
    url: 'https://www.snapchat.com',
  },
];
