export interface FaqItem {
  q: string;
  a: string;
  showOnHome?: boolean;
}

export const FAQS: readonly FaqItem[] = [
  {
    q: 'Which movements does it support?',
    a: 'LeanReps currently tracks 6 bodyweight exercises — push-ups, squats, jumping jacks, standing knee raises, plank shoulder taps, and lunges — with new movements added regularly.',
    showOnHome: true,
  },
  {
    q: 'How do I set up my phone?',
    a: 'Prop it about four feet away at floor level — upright or landscape — with your whole body in frame. A countdown gives you time to get in position.',
    showOnHome: true,
  },
  {
    q: 'Does it really count every rep?',
    a: "Yes, and it's watching your body, not a timer. If a rep doesn't reach depth it still counts, but it pulls your depth score down — that's the point.",
    showOnHome: true,
  },
  {
    q: 'Is my video recorded or uploaded?',
    a: "No. Frames are processed on your device and discarded immediately. Nothing is saved, nothing is sent, and there's no server to send it to.",
    showOnHome: true,
  },
  {
    q: 'Which phones does it work on?',
    a: 'LeanReps is available now on iOS 18.2+. Android 8.0+ is coming soon — join the waitlist on our Android page.',
    showOnHome: true,
  },
  {
    q: 'Is it free?',
    a: 'LeanReps is completely free during our initial rollout while we bring the system to production grade with real users. You get full access to all features with zero ads and no credit card required. Once we reach our target standards and build our core community, we plan to introduce paid options.',
    showOnHome: true,
  },
  {
    q: 'How do I get in touch with customer support?',
    a: 'You can email our team directly at support@leanreps.com. Whether you need help setting up your phone, have encountered a bug, or want to suggest new exercise movements, we are here to help and typically respond within 24 hours.',
  },
  {
    q: 'What if it miscounts?',
    a: "It can, mostly when your whole body isn't in frame or the room is very dark. Reframe and it recovers. There is no manual mid-set editing — just reframe and keep going.",
  },
  {
    q: 'Do I need a tripod?',
    a: 'No. Lean it against a wall, a water bottle, a shoe. It just needs to sit still and see all of you.',
  },
  {
    q: 'Does it work in a dark room?',
    a: "It needs enough light to clearly see your body outline. Normal indoor room lighting or daylight is plenty, but pitch darkness won't work.",
  },
  {
    q: 'Do I need an account?',
    a: 'No account, no email, no login. Open it and start.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. Everything runs on your phone, so airplane mode is fine.',
  },
  {
    q: 'Will it drain my battery?',
    a: 'Very little — typically around 1–2% for a standard 10–15 minute workout session.',
  },
  {
    q: 'Do I need a watch or any other hardware?',
    a: 'No. Just your phone.',
  },
  {
    q: 'What happens to my history if I get a new phone?',
    a: 'Your workout history is stored strictly on your local device for privacy. We are working on a local data export and transfer feature for an upcoming update.',
  },
  {
    q: 'Do I need headphones for the voice cues?',
    a: "No, your phone's built-in speaker is plenty. Voice cues can be toggled on or off per exercise in Settings, and you can also adjust default values and targets for each exercise.",
  },
];

export const HOME_FAQS = FAQS.filter((faq) => faq.showOnHome);
