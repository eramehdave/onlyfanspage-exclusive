export type SocialLink = {
  label: string;
  href: string;
  shortLabel: string;
};

export type SubscriptionPlan = {
  eyebrow: string;
  title: string;
  price: string;
  detail: string;
  href: string;
};

export type ProfilePost = {
  id: string;
  date: string;
  caption: string;
  image: string;
  locked: boolean;
};

export const profileConfig = {
  site: {
    pageTitle: 'Mara Vale | Creator profile',
    shareUrl: 'https://example.com/mara-vale',
  },
  entry: {
    eyebrow: 'Private profile',
    title: 'A little more Mara, just for you.',
    body: 'This page contains mature creator content. Please confirm you are 18 or older to continue.',
    confirmLabel: 'I am 18 or older',
    leaveLabel: 'Leave',
    leaveMessage: 'You need to be 18 or older to view this profile.',
    note: 'By entering, you confirm you meet the age requirement.',
  },
  profile: {
    displayName: 'Mara Vale',
    username: '@maravale',
    joined: 'Joined January 2026',
    location: 'Lisbon, Portugal',
    description: 'A soft place for the bold-hearted. Behind-the-scenes moments, late-night notes, and a little more of the life I do not share anywhere else.',
    followers: '2,367 followers',
    status: 'Online now',
    verificationLabel: 'Verified creator',
    coverImage: '/images/cover.jpg',
    avatarImage: '/images/avatar.jpg',
  },
  socialLinks: [
    { label: 'Instagram', shortLabel: 'IG', href: 'https://instagram.com/' },
    { label: 'TikTok', shortLabel: 'TT', href: 'https://tiktok.com/' },
    { label: 'X', shortLabel: 'X', href: 'https://x.com/' },
  ] satisfies SocialLink[],
  subscriptions: {
    heading: 'Come a little closer',
    subheading: 'The private side of Mara, delivered to you.',
    monthly: {
      eyebrow: 'Monthly access',
      title: 'Subscribe',
      price: '$19.99 / month',
      detail: 'Cancel any time',
      href: 'https://example.com/mara-vale/monthly',
    } satisfies SubscriptionPlan,
    quarterly: {
      eyebrow: 'Best value',
      title: '3 months',
      price: '$49.99',
      detail: 'Save $9.98',
      href: 'https://example.com/mara-vale/3-months',
    } satisfies SubscriptionPlan,
  },
  posts: [
    {
      id: 'open-1',
      date: 'Today, 9:42 AM',
      caption: 'Slow mornings, strong coffee, and a very good reason to stay in bed a little longer.',
      image: '/images/open-1.jpg',
      locked: false,
    },
    {
      id: 'locked-1',
      date: 'Yesterday, 8:16 PM',
      caption: 'A little preview from tonight. The rest is waiting for you inside.',
      image: '/images/locked-1.jpg',
      locked: true,
    },
    {
      id: 'locked-2',
      date: 'January 28, 2026',
      caption: 'The kind of afternoon I wish I could bottle up and keep forever.',
      image: '/images/locked-2.jpg',
      locked: true,
    },
    {
      id: 'locked-3',
      date: 'January 25, 2026',
      caption: 'New set, new mood. You are going to love this one.',
      image: '/images/locked-3.jpg',
      locked: true,
    },
    {
      id: 'locked-4',
      date: 'January 22, 2026',
      caption: 'A secret little look at what I have been working on this week.',
      image: '/images/locked-4.jpg',
      locked: true,
    },
    {
      id: 'locked-5',
      date: 'January 19, 2026',
      caption: 'Golden hour is better when it is just between us.',
      image: '/images/locked-5.jpg',
      locked: true,
    },
    {
      id: 'locked-6',
      date: 'January 16, 2026',
      caption: 'You asked for something softer. I listened.',
      image: '/images/locked-6.jpg',
      locked: true,
    },
    {
      id: 'locked-7',
      date: 'January 12, 2026',
      caption: 'A tiny look behind the scenes before the lights came on.',
      image: '/images/locked-7.jpg',
      locked: true,
    },
    {
      id: 'locked-8',
      date: 'January 8, 2026',
      caption: 'Starting the year exactly how I wanted to.',
      image: '/images/locked-8.jpg',
      locked: true,
    },
  ] satisfies ProfilePost[],
  labels: {
    postsTab: 'Posts',
    mediaTab: 'Media',
    share: 'Share profile',
    copySuccess: 'Link copied',
    copyUnavailable: 'Copy unavailable',
    menu: 'Open menu',
    postOptions: 'More post options',
    coverAlt: 'Creator cover image',
    openImageAlt: 'Mara Vale preview',
    lockedImageAlt: 'Locked post preview',
    unlock: 'Subscribe to unlock',
    lockedLabel: 'Subscribers only',
    previewLabel: 'Preview',
    privatePostLabel: 'Private post',
    sharePostLabel: 'Share',
    missingImage: 'Image preview coming soon',
    coverKicker: 'Private journal',
    coverLine: 'Notes from the other side',
    audienceNote: 'New post every week',
    accessBadge: 'VIP',
    secureNote: 'Secure checkout · Instant access',
    footerBrand: 'MV / private',
    footerNote: 'Thank you for supporting independent creators.',
  },
} as const;
