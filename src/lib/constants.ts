export const CONTACT_EMAIL = 'sayanghosh1887@gmail.com';
export const RESUME_URL =
  'https://drive.google.com/file/d/1tM9gxqBJfbt4q6mep61Vkx4Nkc2K4V7k/view?usp=drive_link';

export interface SocialLinkItem {
  id: 'x' | 'linkedin' | 'email' | 'github' | 'instagram' | 'producthunt' | 'peerlist';
  label: string;
  shortLabel: string;
  href: string;
  ariaLabel: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'x',
    label: 'Twitter / X',
    shortLabel: 'Twitter',
    href: 'https://x.com/SayanDev01',
    ariaLabel: 'Twitter / X profile',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    shortLabel: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sayan-ghosh-b7aaa5293/',
    ariaLabel: 'LinkedIn profile',
  },
  {
    id: 'email',
    label: 'Email',
    shortLabel: 'Email',
    href: `mailto:${CONTACT_EMAIL}`,
    ariaLabel: 'Send email to Sayan Ghosh',
  },
  {
    id: 'github',
    label: 'GitHub',
    shortLabel: 'Github',
    href: 'https://github.com/me-sayanghosh',
    ariaLabel: 'GitHub profile',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    shortLabel: 'Instagram',
    href: 'https://www.instagram.com/sayann.exe/',
    ariaLabel: 'Instagram profile',
  },
  {
    id: 'producthunt',
    label: 'Product Hunt',
    shortLabel: 'Product Hunt',
    href: 'https://www.producthunt.com/@sayan_ghosh30',
    ariaLabel: 'Product Hunt profile',
  },
  {
    id: 'peerlist',
    label: 'Peerlist',
    shortLabel: 'Peerlist',
    href: 'https://peerlist.io/sayanghosh1887',
    ariaLabel: 'Peerlist profile',
  },
];
