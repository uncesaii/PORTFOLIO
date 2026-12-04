export type AchievementKind = 'certification' | 'award';

export type AchievementLink = {
  label: string;
  href: string;
};

export type Achievement = {
  kind: AchievementKind;
  eyebrow: string;
  title: string;
  issuer: string;
  date: string;
  summary: string;
  highlights: readonly string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  link?: AchievementLink;
};

export const achievements: readonly Achievement[] = [
  {
    kind: 'certification',
    eyebrow: 'Certification',
    title: 'Certified Cybersecurity Professional (CCP)',
    issuer: 'Appkademiya',
    date: 'November 2026',
    summary:
      'Completed an industry-aligned cybersecurity certification built around hands-on, practical training.',
    highlights: [
      'Industry-aligned curriculum',
      'Hands-on practical training',
      'Digitally verified credential',
    ],
    image: '/images/certificates/appkademiya-ccp-certificate.jpg',
    imageAlt:
      'Appkademiya Certified Cybersecurity Professional certificate awarded to Jeric Septimo',
    imageWidth: 1754,
    imageHeight: 1240,
    link: {
      label: 'Verify credential',
      href: 'https://appkademiya.online/verify/CERT-CCP-CYBERSECURITY-PROFESSIONAL-20261117-031CE701302B',
    },
  },
  {
    kind: 'award',
    eyebrow: 'Achievement',
    title: '1st Place — Cybersec Mini CTF',
    issuer: 'Shinigami.ph',
    date: '2026',
    summary:
      'Topped the leaderboard in a timed Capture the Flag competition, solving every challenge ahead of the field.',
    highlights: ['Ranked #1 of 30 players', '2,200 points', '17/17 challenges solved in 15:45'],
    image: '/images/achievements/shinigamiph-mini-ctf-leaderboard.jpg',
    imageAlt: 'Shinigami.ph Mini CTF leaderboard showing Unces ranked first with 2,200 points',
    imageWidth: 1600,
    imageHeight: 1408,
  },
];
