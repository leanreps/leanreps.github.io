export const SITE_URL = 'https://leanreps.com';
export const APP_STORE_URL = 'https://apps.apple.com/app/leanreps/id6813911526';
export const ANDROID_WAITLIST_URL = 'https://forms.gle/jAqn8b8rJmwTPAMw8';
export const SUPPORT_EMAIL = 'support@leanreps.com';
export const PRIVACY_EMAIL = 'privacy@leanreps.com';

export const SOCIAL_LINKS = [
  {
    href: 'https://x.com/Lean_Reps',
    label: '@Lean_Reps',
    ariaLabel: 'LeanReps on X',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    href: 'https://www.youtube.com/@Lean_Reps',
    label: 'YouTube',
    ariaLabel: 'LeanReps on YouTube',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
] as const;

export interface ExerciseItem {
  name: string;
  category: string;
  metrics: string;
}

export const EXERCISES: readonly ExerciseItem[] = [
  {
    name: 'Push-ups',
    category: 'Upper body',
    metrics: 'Depth, elbow tuck & tempo',
  },
  {
    name: 'Squats',
    category: 'Lower body',
    metrics: 'Depth, knee tracking & tempo',
  },
  {
    name: 'Jumping jacks',
    category: 'Cardio',
    metrics: 'Overhead reach, stance & symmetry',
  },
  {
    name: 'Standing knee raises',
    category: 'Core',
    metrics: 'Knee height, posture & control',
  },
  {
    name: 'Plank shoulder taps',
    category: 'Core',
    metrics: 'Full reach, hip stability & tempo',
  },
  {
    name: 'Lunges',
    category: 'Legs',
    metrics: 'Depth, torso posture & tempo',
  },
];
