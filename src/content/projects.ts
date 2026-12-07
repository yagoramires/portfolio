export type WorkSlug = 'carreira' | 'tasafe' | 'aira' | 'flui' | 'rad-poker' | 'yield' | 'pump';

export type Work = {
  slug: WorkSlug;
  name: string;
  url: string;
  image: string;
};

export const work: Work[] = [
  { slug: 'carreira', name: 'Carreira Médica', url: 'https://carreiramedica.pucpr.br/', image: '/work/carreira.webp' },
  { slug: 'tasafe', name: 'tasafe', url: 'https://tasafe.ai/', image: '/work/tasafe.webp' },
  { slug: 'aira', name: 'AIRA', url: 'https://github.com/GoogleCloudPlatform/aira', image: '/work/aira.webp' },
  { slug: 'flui', name: 'Flui', url: 'https://flui.ftd.com.br/', image: '/work/flui.webp' },
  { slug: 'rad-poker', name: 'Rad Poker', url: 'https://rad-poker.vercel.app', image: '/work/rad-poker.webp' },
  { slug: 'yield', name: 'Yield', url: 'https://github.com/yagoramires/yield', image: '/work/yield.webp' },
  { slug: 'pump', name: 'Pump', url: 'https://yagoramires.github.io/pump/', image: '/work/pump.webp' },
];
