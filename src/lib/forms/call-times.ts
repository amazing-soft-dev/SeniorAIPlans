/**
 * The four call windows, in one place. The form, the lead email and the plan-intake email
 * all read this, so the words a visitor picks are the words the agency receives.
 * This file stays free of zod so a client form can import it without shipping the schema library.
 */
export const BEST_TIME_LABELS = {
  morning: 'Morning (8 a.m. to noon)',
  afternoon: 'Afternoon (noon to 4 p.m.)',
  evening: 'Evening (4 to 6 p.m.)',
  anytime: 'Any time',
} as const;

export const BEST_TIMES = ['morning', 'afternoon', 'evening', 'anytime'] as const satisfies readonly (keyof typeof BEST_TIME_LABELS)[];
