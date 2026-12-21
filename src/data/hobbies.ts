import cinemaFrameImg from '@/src/assets/images/hobby_cinema_frame.webp';
import cinemaFrameSmImg from '@/src/assets/images/hobby_cinema_frame_sm.webp';
import footballStadiumImg from '@/src/assets/images/hobby_football_stadium.webp';
import footballStadiumSmImg from '@/src/assets/images/hobby_football_stadium_sm.webp';
import guitarCloseImg from '@/src/assets/images/hobby_guitar_close.webp';
import guitarCloseSmImg from '@/src/assets/images/hobby_guitar_close_sm.webp';

export type HobbyId = 'football' | 'guitar' | 'music' | 'cinema';

export interface HobbyChapter {
  id: HobbyId;
  number: string;
  tag: string;
  title: string;
  scriptWord?: string;
  description: string;
  moodLabel: string;
  imageUrl?: string;
  imageSrcSet?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
}

export const BEYOND_THE_CODE_META = {
  eyebrow: '04 / THE HUMAN SIDE',
  sectionTitle: 'BEYOND THE CODE',
  headline: 'A LITTLE MORE ABOUT ME.',
  supportingLine:
    '“Beyond building digital experiences, there are a few things that keep me inspired, creative, and connected to life.”',
  closingStatement:
    'I BUILD WITH TECHNOLOGY. I CREATE WITH IMAGINATION. AND I FIND INSPIRATION BEYOND THE SCREEN.',
} as const;

export const HOBBIES: HobbyChapter[] = [
  {
    id: 'football',
    number: '01',
    tag: '01 — FOOTBALL',
    title: 'THE BEAUTIFUL GAME',
    description:
      'Football is where energy, teamwork, discipline, and passion come together.',
    moodLabel: 'Pitch Rhythm & Instinct',
    imageUrl: footballStadiumImg,
    imageSrcSet: `${footballStadiumSmImg} 600w, ${footballStadiumImg} 960w`,
    imageWidth: 960,
    imageHeight: 536,
    imageAlt:
      'Atmospheric night football pitch illuminated by golden floodlights fading into deep charcoal and burgundy shadows',
  },
  {
    id: 'guitar',
    number: '02',
    tag: '02 — PLAYING GUITAR',
    title: 'SIX STRINGS. ENDLESS STORIES.',
    description:
      'Playing guitar gives me a creative escape and a way to express myself through music.',
    moodLabel: 'Acoustic Resonance',
    imageUrl: guitarCloseImg,
    imageSrcSet: `${guitarCloseSmImg} 600w, ${guitarCloseImg} 960w`,
    imageWidth: 960,
    imageHeight: 717,
    imageAlt:
      'Close-up of dark mahogany acoustic guitar strings catching warm champagne-gold rim lighting',
  },
  {
    id: 'music',
    number: '03',
    tag: '03 — LISTENING TO MUSIC',
    title: 'LOST IN THE SOUND',
    description:
      'Music is part of my everyday world. It helps me relax, focus, and find inspiration.',
    moodLabel: 'Harmonic Immersion',
  },
  {
    id: 'cinema',
    number: '04',
    tag: '04 — WATCHING MOVIES',
    title: 'FRAMES THAT TELL STORIES',
    description:
      'I enjoy watching movies for their storytelling, cinematography, imagination, and unforgettable moments.',
    moodLabel: '35mm Atmosphere',
    imageUrl: cinemaFrameImg,
    imageSrcSet: `${cinemaFrameSmImg} 600w, ${cinemaFrameImg} 960w`,
    imageWidth: 960,
    imageHeight: 536,
    imageAlt:
      'Dark luxury cinema auditorium with a golden projector beam casting onto a minimalist horizon screen',
  },
];
