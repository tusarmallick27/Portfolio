export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  relationship: string;
  /** Optional portrait/avatar URL; falls back to initials badge when omitted */
  avatarUrl?: string;
}

/**
 * Editable Kind Words / Testimonials list.
 * Keep empty to keep the Kind Words section hidden until genuine testimonials are added.
 *
 * Example entry:
 * {
 *   id: 'mentor-1',
 *   quote: 'A thoughtful builder with strong problem-solving focus.',
 *   name: 'Full Name',
 *   relationship: 'Mentor',
 *   avatarUrl: '/assets/testimonials/person.jpg',
 * }
 */
export const TESTIMONIALS: TestimonialItem[] = [];
