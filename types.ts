
import React from 'react';

export interface Platform {
  id: string;
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  color: string;
  promptSuggestion: string;
  placeholder: string;
  url: string;
}
