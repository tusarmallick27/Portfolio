import cinemaFrameImg from '@/src/assets/images/hobby_cinema_frame_1797406647595.jpg';
import footballStadiumImg from '@/src/assets/images/hobby_football_stadium_1797406647673.jpg';
import guitarCloseImg from '@/src/assets/images/hobby_guitar_close_1797406647923.jpg';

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
    imageAlt:
      'Dark luxury cinema auditorium with a golden projector beam casting onto a minimalist horizon screen',
  },
];
