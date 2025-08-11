export interface WeddingTheme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    textLight: string;
    gold: string;
  };
  fonts: {
    primary: string;
    secondary: string;
    accent?: string;
  };
  style: {
    heroStyle: 'overlay' | 'split' | 'minimal' | 'ornate';
    cornerDecoration?: string;
    backgroundPattern?: string;
    buttonStyle: 'rounded' | 'sharp' | 'pill' | 'ornate';
    cardStyle: 'clean' | 'bordered' | 'shadow' | 'ornate';
  };
}

export const themes: Record<string, WeddingTheme> = {
  classic: {
    name: 'Classic Elegance',
    colors: {
      primary: '#D4AF37',
      secondary: '#2C3E50',
      accent: '#F8E5E5',
      background: 'from-rose-50 to-white',
      text: '#1F2937',
      textLight: '#6B7280',
      gold: '#D4AF37'
    },
    fonts: {
      primary: 'Playfair Display',
      secondary: 'Montserrat'
    },
    style: {
      heroStyle: 'overlay',
      buttonStyle: 'rounded',
      cardStyle: 'shadow'
    }
  },
  
  minimal: {
    name: 'Minimalist Modern',
    colors: {
      primary: '#000000',
      secondary: '#FFFFFF',
      accent: '#F5F5F5',
      background: 'from-white to-gray-50',
      text: '#000000',
      textLight: '#666666',
      gold: '#333333'
    },
    fonts: {
      primary: 'Helvetica Neue',
      secondary: 'Inter',
      accent: 'Space Mono'
    },
    style: {
      heroStyle: 'minimal',
      buttonStyle: 'sharp',
      cardStyle: 'clean',
      backgroundPattern: 'data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse"%3E%3Cpath d="M 100 0 L 0 0 0 100" fill="none" stroke="rgba(0,0,0,0.02)" stroke-width="1"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width="100" height="100" fill="url(%23grid)" /%3E%3C/svg%3E'
    }
  },
  
  rustic: {
    name: 'Rustic Garden',
    colors: {
      primary: '#7C6F64',
      secondary: '#92A68A',
      accent: '#F4E8DC',
      background: 'from-amber-50 via-white to-green-50',
      text: '#3E2723',
      textLight: '#5D4037',
      gold: '#B8860B'
    },
    fonts: {
      primary: 'Amatic SC',
      secondary: 'Quicksand',
      accent: 'Dancing Script'
    },
    style: {
      heroStyle: 'split',
      buttonStyle: 'pill',
      cardStyle: 'bordered',
      cornerDecoration: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <g stroke="currentColor" stroke-width="1" fill="none" opacity="0.3">
          <path d="M10,10 Q50,5 90,10" />
          <path d="M5,15 Q50,10 95,15" />
          <circle cx="20" cy="20" r="2" fill="currentColor" />
          <circle cx="80" cy="20" r="2" fill="currentColor" />
          <path d="M25,10 C25,10 30,25 35,15 C40,5 45,20 50,10 C55,0 60,15 65,10 C70,5 75,10 75,10" />
        </g>
      </svg>`,
      backgroundPattern: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Cg fill="none" stroke="rgba(146,166,138,0.1)" stroke-width="0.5"%3E%3Cpath d="M50 30 C30 30, 20 50, 30 60 S50 70, 50 70 S70 60, 70 60 S70 30, 50 30 Z"/%3E%3Cpath d="M50 40 L50 60 M40 50 L60 50"/%3E%3C/g%3E%3C/svg%3E'
    }
  },
  
  luxe: {
    name: 'Luxe Velvet',
    colors: {
      primary: '#4A148C',
      secondary: '#C9A961',
      accent: '#1A0033',
      background: 'from-purple-950 via-purple-900 to-indigo-950',
      text: '#FFFFFF',
      textLight: '#E1BEE7',
      gold: '#FFD700'
    },
    fonts: {
      primary: 'Didot',
      secondary: 'Bodoni Moda',
      accent: 'Great Vibes'
    },
    style: {
      heroStyle: 'ornate',
      buttonStyle: 'ornate',
      cardStyle: 'ornate',
      cornerDecoration: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#FFD700;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#FFA500;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#FFD700;stop-opacity:1" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#goldGrad)" stroke-width="2" opacity="0.6">
          <path d="M20,20 Q50,10 80,20 T140,20 T180,20" />
          <path d="M20,180 Q50,190 80,180 T140,180 T180,180" />
          <path d="M20,20 Q10,50 20,80 T20,140 T20,180" />
          <path d="M180,20 Q190,50 180,80 T180,140 T180,180" />
          <circle cx="100" cy="100" r="30" stroke-dasharray="5,5" />
          <path d="M70,100 Q100,70 130,100 Q100,130 70,100" />
        </g>
      </svg>`,
      backgroundPattern: 'data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3Cpattern id="ornate" width="50" height="50" patternUnits="userSpaceOnUse"%3E%3Ccircle cx="25" cy="25" r="20" fill="none" stroke="rgba(255,215,0,0.05)" stroke-width="1"/%3E%3Ccircle cx="25" cy="25" r="10" fill="none" stroke="rgba(255,215,0,0.03)" stroke-width="0.5"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width="100" height="100" fill="url(%23ornate)" /%3E%3C/svg%3E'
    }
  }
};

export const getThemeClasses = (theme: WeddingTheme, element: string) => {
  switch (element) {
    case 'hero-gradient':
      if (theme.name === 'Minimalist Modern') {
        return 'bg-white';
      } else if (theme.name === 'Luxe Velvet') {
        return `bg-gradient-to-br ${theme.colors.background}`;
      }
      return `bg-gradient-to-b ${theme.colors.background}`;
      
    case 'button':
      const baseButton = 'px-8 py-3 transition-all font-medium';
      if (theme.style.buttonStyle === 'sharp') {
        return `${baseButton} border-2 border-current hover:bg-black hover:text-white`;
      } else if (theme.style.buttonStyle === 'pill') {
        return `${baseButton} rounded-full border-2 border-current hover:scale-105`;
      } else if (theme.style.buttonStyle === 'ornate') {
        return `${baseButton} rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-600 text-purple-950 shadow-xl hover:shadow-2xl transform hover:scale-105`;
      }
      return `${baseButton} rounded-full border-2 border-white hover:bg-white hover:text-gray-800`;
      
    case 'card':
      if (theme.style.cardStyle === 'clean') {
        return 'bg-white border border-gray-200';
      } else if (theme.style.cardStyle === 'bordered') {
        return 'bg-white/90 border-2 border-dashed border-amber-700/30 shadow-md';
      } else if (theme.style.cardStyle === 'ornate') {
        return 'bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-md border border-yellow-500/30 shadow-2xl';
      }
      return 'bg-white shadow-xl';
      
    case 'text-primary':
      return theme.colors.text;
      
    case 'text-secondary':
      return theme.colors.textLight;
      
    default:
      return '';
  }
};