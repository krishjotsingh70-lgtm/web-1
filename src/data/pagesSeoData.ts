import type { Metadata } from 'next';
import { SEO_CONFIG } from './seoData';

export interface PageSeoEntry {
  key: string;
  path: string;
  navLabel: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  semanticKeywords: string[];
  ogTitle: string;
  ogDescription: string;
  h1: string;
}

export const PAGES_SEO: Record<string, PageSeoEntry> = {
  home: {
    key: 'home',
    path: '/',
    navLabel: 'Home',
    title: 'Krishjot Singh | Video Editor & Graphic Designer Portfolio',
    description:
      'Explore the creative portfolio of Krishjot Singh, a video editor and graphic designer in Ludhiana, Punjab crafting YouTube edits, cinematic wedding reels, thumbnails, and brand visuals.',
    primaryKeyword: 'Krishjot Singh Video Editor and Graphic Designer',
    secondaryKeywords: [
      'Freelance Video Editor Ludhiana',
      'Graphic Designer Punjab India',
      'Creative Visual Storytelling',
      'YouTube Video Editing India',
      'Custom Brand Graphics',
    ],
    longTailKeywords: [
      'hire freelance video editor and graphic designer in Ludhiana Punjab',
      'creative portfolio for YouTube editing and social media graphics',
    ],
    semanticKeywords: [
      'post-production',
      'visual identity',
      'audience retention',
      'digital media creator',
    ],
    ogTitle: 'Krishjot Singh | Video Editor & Graphic Designer Portfolio',
    ogDescription:
      'Cinematic video editing, wedding reels, high-CTR thumbnails, and graphic design by Krishjot Singh in Ludhiana, Punjab.',
    h1: 'Video Editor & Graphic Designer Crafting Visual Stories',
  },
  about: {
    key: 'about',
    path: '/about-krishjot-singh',
    navLabel: 'About',
    title: 'About Krishjot Singh | Creative Journey & Story',
    description:
      'Meet Krishjot Singh, a video editor and graphic designer from Ludhiana, Punjab. Discover my creative background, experience timeline, working philosophy, and client goals.',
    primaryKeyword: 'About Krishjot Singh Creative Designer',
    secondaryKeywords: [
      'Krishjot Singh Ludhiana',
      'Punjab Video Editor Background',
      'Freelance Visual Artist Story',
      'Creative Experience Timeline',
      'Visual Storyteller India',
    ],
    longTailKeywords: [
      'creative journey of Krishjot Singh video editor from Punjab',
      'working philosophy of a freelance visual designer in India',
    ],
    semanticKeywords: [
      'creative career',
      'client collaboration',
      'visual communication',
      'production workflow',
    ],
    ogTitle: 'About Krishjot Singh | Creative Journey & Philosophy',
    ogDescription:
      'Learn about Krishjot Singh’s background in video editing, motion graphics, and visual design in Punjab, India.',
    h1: 'About Krishjot Singh',
  },
  skills: {
    key: 'skills',
    path: '/skills-and-tools',
    navLabel: 'Skills & Tools',
    title: 'Tools & Skill Arsenal | Video Editing & Design Software',
    description:
      'Explore the software stack and creative skills used by Krishjot Singh, including Adobe Premiere Pro, After Effects, Photoshop, Illustrator, Corel Draw, and Canva.',
    primaryKeyword: 'Video Editing Software and Graphic Design Tools',
    secondaryKeywords: [
      'Adobe Premiere Pro Specialist',
      'After Effects Motion Artist',
      'Photoshop Thumbnail Workflow',
      'Illustrator Vector Design',
      'Corel Draw Print Formatting',
      'Canva Rapid Templates',
    ],
    longTailKeywords: [
      'professional software used for video editing and graphic design projects',
      'how Adobe Premiere Pro and After Effects improve viewer retention',
    ],
    semanticKeywords: [
      'color grading',
      'audio sync',
      'keyframe animation',
      'raster and vector',
    ],
    ogTitle: 'Tools & Skill Arsenal | Krishjot Singh',
    ogDescription:
      'Industry-standard editing, motion graphics, and graphic design tools used to deliver reliable client results.',
    h1: 'Tools & Skill Arsenal',
  },
  services: {
    key: 'services',
    path: '/creative-services',
    navLabel: 'Services',
    title: 'Creative Services | Video Editing, Reels, Thumbnails & Design',
    description:
      'Browse creative services by Krishjot Singh: YouTube video editing, Instagram Reels editing, thumbnail design, brand identity, advertisement videos, and motion graphics.',
    primaryKeyword: 'Video Editing and Graphic Design Services',
    secondaryKeywords: [
      'YouTube Video Editing Packages',
      'Instagram Reels Editing Service',
      'High CTR Thumbnail Designer',
      'Brand Identity Design India',
      'Commercial Ad Video Production',
      '2D Motion Graphics Service',
    ],
    longTailKeywords: [
      'custom video editing and social media design services for creators',
      'monthly retainer video editor for YouTube channels and agencies',
    ],
    semanticKeywords: [
      'turnaround time',
      'engagement boost',
      'social media creatives',
      'commercial promos',
    ],
    ogTitle: 'Creative Services & Offerings | Krishjot Singh',
    ogDescription:
      'End-to-end video editing, reels, YouTube thumbnails, brand identity, and motion graphics tailored for creators and brands.',
    h1: 'Creative Services & Offerings',
  },
  featuredWork: {
    key: 'featuredWork',
    path: '/featured-work',
    navLabel: 'Featured Work',
    title: 'Featured Work Slideshow | Selected Design & Poster Projects',
    description:
      'View a curated slideshow of selected works by Krishjot Singh including YouTube thumbnails, royal wedding invitation cards, event banners, and commercial posters.',
    primaryKeyword: 'Featured Graphic Design and Poster Projects',
    secondaryKeywords: [
      'YouTube Thumbnail Showcase',
      'Commercial Poster Artwork',
      'Event Banner Design India',
      'Royal Wedding Invitation Cards',
      'Visual Design Slideshow',
    ],
    longTailKeywords: [
      'curated slideshow of posters thumbnails and wedding invitations',
      'featured graphic design artwork created for brands and institutions',
    ],
    semanticKeywords: [
      'typography layout',
      'visual composition',
      'print and digital posters',
      'highlight gallery',
    ],
    ogTitle: 'Featured Work Slideshow | Krishjot Singh',
    ogDescription:
      'Browse featured YouTube thumbnails, custom wedding invitation designs, and promotional posters in an interactive slideshow.',
    h1: 'My Work – Featured Slideshow',
  },
  watchInAction: {
    key: 'watchInAction',
    path: '/watch-in-action',
    navLabel: 'Watch In Action',
    title: 'Watch In Action | Short-Form Reels & Video Editing Showcase',
    description:
      'Watch short-form video edits, Instagram Reels, dynamic cuts, animated captions, and sound-designed highlights edited by Krishjot Singh.',
    primaryKeyword: 'Short Form Reels and Video Editing Showcase',
    secondaryKeywords: [
      'Instagram Reel Video Edits',
      'High Retention Short Form Video',
      'Dynamic Cuts and SFX',
      'YouTube Shorts Editing',
      'Video Post Production Samples',
    ],
    longTailKeywords: [
      'watch real short form Instagram reel edits and video samples',
      'high retention vertical video editing with sound design and captions',
    ],
    semanticKeywords: [
      'speed ramping',
      'audio mixing',
      'vertical 9:16 format',
      'viewer retention',
    ],
    ogTitle: 'Watch In Action | Video Editing Showcase by Krishjot Singh',
    ogDescription:
      'Experience fast-paced reels, dynamic transitions, and sound-designed video edits in action.',
    h1: 'Watch In Action',
  },
  weddingReels: {
    key: 'weddingReels',
    path: '/cinematic-wedding-reels',
    navLabel: 'Wedding Reels',
    title: 'Cinematic Wedding Reels & Highlight Films | Krishjot Singh',
    description:
      'Watch cinematic wedding reels, Haldi & Sangeet highlights, widescreen wedding teasers, and custom invitation designs edited by Krishjot Singh in Punjab, India.',
    primaryKeyword: 'Cinematic Wedding Reels',
    secondaryKeywords: [
      'Wedding Highlight Videos',
      'Wedding Cinematography',
      'Wedding Video Editing',
      'Cinematic Wedding Films',
      'Punjabi Wedding Reels Editor',
      'Wedding Invitation Card Design',
    ],
    longTailKeywords: [
      'cinematic wedding reels and highlight video editing in Punjab India',
      'white label wedding video editing for photography studios',
    ],
    semanticKeywords: [
      'Haldi and Sangeet',
      'wedding teaser',
      'filmic color grading',
      'beat-synced transitions',
    ],
    ogTitle: 'Cinematic Wedding Reels | Krishjot Singh',
    ogDescription:
      'Curated collection of cinematic wedding reels, highlight teasers, and traditional wedding invitation designs.',
    h1: 'Cinematic Wedding Reels',
  },
  portfolio: {
    key: 'portfolio',
    path: '/portfolio',
    navLabel: 'Portfolio',
    title: 'Portfolio | Thumbnails, Posters, Wedding Cards & Video Edits',
    description:
      'Browse the complete portfolio of Krishjot Singh organized by category: YouTube Thumbnails, Wedding Invitations, Video Editing, Commercial Posters, and Reels.',
    primaryKeyword: 'Video Editing and Graphic Design Portfolio',
    secondaryKeywords: [
      'YouTube Thumbnail Portfolio',
      'Poster Design Gallery',
      'Wedding Card Portfolio',
      'Creative Design Case Studies',
      'Freelance Editor Work Samples',
    ],
    longTailKeywords: [
      'complete portfolio of thumbnails posters wedding cards and video edits',
      'browse creative design projects by category on mobile and desktop',
    ],
    semanticKeywords: [
      'creative showcase',
      'client projects',
      'visual deliverables',
      'design gallery',
    ],
    ogTitle: 'Featured Portfolio Work | Krishjot Singh',
    ogDescription:
      'Explore categorized creative work across YouTube thumbnails, posters, wedding invitations, and video editing.',
    h1: 'Featured Portfolio Work',
  },
  testimonials: {
    key: 'testimonials',
    path: '/client-testimonials',
    navLabel: 'Testimonials',
    title: 'Client Testimonials | What Clients Say About Krishjot Singh',
    description:
      'Read client feedback from YouTube creators, marketing directors, and educators who collaborated with Krishjot Singh on video editing and graphic design.',
    primaryKeyword: 'Krishjot Singh Client Testimonials',
    secondaryKeywords: [
      'Video Editor Client Feedback',
      'YouTube Creator Testimonials',
      'Agency Design Collaboration',
      'Client Experience Stories',
      'Trusted Creative Partner',
    ],
    longTailKeywords: [
      'what YouTube creators and agencies say about working with Krishjot Singh',
      'client feedback on video pacing thumbnails and turnaround time',
    ],
    semanticKeywords: [
      'client satisfaction',
      'communication',
      'creative partnership',
      'project delivery',
    ],
    ogTitle: 'What Clients Say | Krishjot Singh',
    ogDescription:
      'Client feedback from creators, agencies, and coaches who partnered with Krishjot Singh.',
    h1: 'What Clients Say',
  },
  faqs: {
    key: 'faqs',
    path: '/faqs',
    navLabel: 'FAQs',
    title: 'FAQs | Video Editing & Design Process, Revisions & Turnaround',
    description:
      'Find clear answers about video editing services, software used, project turnaround times, revision rounds, raw footage sharing, and monthly retainers.',
    primaryKeyword: 'Video Editing and Design Services FAQ',
    secondaryKeywords: [
      'Video Editing Turnaround Time',
      'How Revisions Work',
      'Submit Raw Footage Online',
      'Monthly Video Retainer Questions',
      'Wedding Film Editing FAQ',
    ],
    longTailKeywords: [
      'how to send raw video footage and collaborate with a freelance editor',
      'typical turnaround time for YouTube thumbnails reels and wedding edits',
    ],
    semanticKeywords: [
      'workflow process',
      'Google Drive transfer',
      'revision policy',
      'project timeline',
    ],
    ogTitle: "Got Questions? We've Got Answers | Krishjot Singh",
    ogDescription:
      'Clear answers on services, turnaround times, revisions, file sharing, and ongoing retainers.',
    h1: "Got Questions? We've Got Answers",
  },
  contact: {
    key: 'contact',
    path: '/contact',
    navLabel: 'Contact',
    title: 'Contact Krishjot Singh | Hire Video Editor & Graphic Designer',
    description:
      'Get in touch with Krishjot Singh in Ludhiana, Punjab for video editing, wedding reels, YouTube thumbnails, or graphic design via form, WhatsApp, phone, or email.',
    primaryKeyword: 'Contact Video Editor and Graphic Designer in Ludhiana',
    secondaryKeywords: [
      'Hire Krishjot Singh',
      'Book Wedding Reel Edit',
      'YouTube Thumbnail Inquiry',
      'Punjab Freelance Editor Contact',
      'WhatsApp Video Editing Quote',
    ],
    longTailKeywords: [
      'contact freelance video editor in Ludhiana Punjab for project inquiry',
      'request a quote for YouTube editing wedding reels or poster design',
    ],
    semanticKeywords: [
      'project inquiry',
      'direct consultation',
      'freelance booking',
      'custom quote',
    ],
    ogTitle: 'Get In Touch | Krishjot Singh',
    ogDescription:
      'Reach out via enquiry form, WhatsApp (+91 8847476526), or email (krishjotsingh2@gmail.com) to start your project.',
    h1: 'Get In Touch',
  },
};

export function buildPageMetadata(entry: PageSeoEntry): Metadata {
  const canonicalUrl =
    entry.path === '/' ? SEO_CONFIG.baseUrl : `${SEO_CONFIG.baseUrl}${entry.path}`;

  return {
    title: {
      absolute: entry.title,
    },
    description: entry.description,
    keywords: [
      entry.primaryKeyword,
      ...entry.secondaryKeywords,
      ...entry.longTailKeywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: SEO_CONFIG.siteName,
      title: entry.ogTitle,
      description: entry.ogDescription,
      images: [
        {
          url: '/images/krishjot_about.jpg',
          width: 1200,
          height: 630,
          alt: `${entry.h1} - Krishjot Singh`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: entry.ogTitle,
      description: entry.ogDescription,
      images: ['/images/krishjot_about.jpg'],
      creator: '@krishjotsingh',
    },
  };
}
