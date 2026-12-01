export interface WeddingReel {
  id: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  duration: string;
  aspect: '9:16' | '16:9';
  category: 'Vertical Reel' | 'Widescreen Teaser';
  tools: string[];
  description: string;
}

export const WEDDING_REELS: WeddingReel[] = [
  {
    id: 'wedding-reel-1',
    title: 'Royal Bridal & Ceremony Reel',
    subtitle: 'Cinematic Slow-Motion & Warm Film Grade',
    videoSrc: '/videos/wedding-reels/wedding-reel-1.mp4',
    duration: '0:29',
    aspect: '9:16',
    category: 'Vertical Reel',
    tools: ['Premiere Pro', 'After Effects', 'Film LUTs'],
    description:
      'Vertical 9:16 wedding highlight reel crafted with rhythmic beat-synced cuts, warm golden color grading, and emotional storytelling.',
  },
  {
    id: 'wedding-reel-2',
    title: 'Quick Haldi & Sangeet Energy Cut',
    subtitle: 'Fast-Paced Beat Sync & Vibrant Glow',
    videoSrc: '/videos/wedding-reels/wedding-reel-2.mp4',
    duration: '0:14',
    aspect: '9:16',
    category: 'Vertical Reel',
    tools: ['Premiere Pro', 'Speed Ramping', 'SFX'],
    description:
      'High-energy short-form wedding reel designed for Instagram Reels with crisp speed ramps, upbeat transitions, and vibrant festive colors.',
  },
  {
    id: 'wedding-reel-3',
    title: 'Cinematic Wedding Highlight Film',
    subtitle: 'Widescreen Story & Atmospheric Sound Design',
    videoSrc: '/videos/wedding-reels/wedding-reel-3.mp4',
    duration: '0:28',
    aspect: '16:9',
    category: 'Widescreen Teaser',
    tools: ['Premiere Pro', 'DaVinci Color', 'Sound Design'],
    description:
      'Widescreen 16:9 cinematic wedding teaser blending intimate couple moments, rich filmic contrast, and custom audio layering.',
  },
  {
    id: 'wedding-reel-4',
    title: 'Timeless Couple Moments Reel',
    subtitle: 'Smooth Transitions & Romantic Pacing',
    videoSrc: '/videos/wedding-reels/wedding-reel-4.mp4',
    duration: '0:25',
    aspect: '9:16',
    category: 'Vertical Reel',
    tools: ['Premiere Pro', 'After Effects', 'Color Grading'],
    description:
      'Elegant vertical wedding reel showcasing candid smiles, seamless motion transitions, and balanced natural skin tones.',
  },
  {
    id: 'wedding-reel-5',
    title: 'Grand Celebration & Baraat Highlight',
    subtitle: 'Dynamic Motion & Cinematic Framing',
    videoSrc: '/videos/wedding-reels/wedding-reel-5.mp4',
    duration: '0:26',
    aspect: '9:16',
    category: 'Vertical Reel',
    tools: ['Premiere Pro', 'Motion FX', 'Audio Mix'],
    description:
      'Celebration-focused wedding reel capturing vibrant ceremony highlights with punchy cuts and cohesive color aesthetics.',
  },
  {
    id: 'wedding-reel-6',
    title: 'Signature Wedding Teaser Short',
    subtitle: 'Minimalist Story Hook for Instagram',
    videoSrc: '/videos/wedding-reels/wedding-reel-6.mp4',
    duration: '0:14',
    aspect: '9:16',
    category: 'Vertical Reel',
    tools: ['Premiere Pro', 'Film Look', 'Beat Sync'],
    description:
      'Short, high-retention Instagram wedding reel built around an instant visual hook, clean pacing, and polished finishing.',
  },
  {
    id: 'wedding-reel-7',
    title: 'Dreamy Couple Portrait Reel',
    subtitle: 'Soft Golden Highlights & Smooth Motion',
    videoSrc: '/videos/wedding-reels/wedding-reel-7.mp4',
    duration: '0:15',
    aspect: '9:16',
    category: 'Vertical Reel',
    tools: ['Premiere Pro', 'After Effects', 'Film LUTs'],
    description:
      'Compact 9:16 portrait wedding reel featuring gentle speed ramps, luminous skin tones, and seamless rhythm-matched cuts.',
  },
  {
    id: 'wedding-reel-8',
    title: 'Evening Reception & Festive Highlight',
    subtitle: 'Vibrant Color Grade & Dynamic Cuts',
    videoSrc: '/videos/wedding-reels/wedding-reel-8.mp4',
    duration: '0:23',
    aspect: '9:16',
    category: 'Vertical Reel',
    tools: ['Premiere Pro', 'Color Grading', 'Sound Design'],
    description:
      'High-definition vertical wedding reel capturing evening celebration energy with crisp lighting balance and immersive audio sync.',
  },
];
