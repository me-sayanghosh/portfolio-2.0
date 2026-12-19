import { Linkedin, Mail, Github, Instagram, Rocket, Users } from 'lucide-react';
import type { SocialLinkItem } from '../lib/constants';

export default function SocialIcon({ id, className = 'w-6 h-6' }: { id: SocialLinkItem['id']; className?: string }) {
  switch (id) {
    case 'x':
      return (
        <svg className={`${className} fill-current`} viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'email':
      return <Mail className={className} />;
    case 'github':
      return <Github className={className} />;
    case 'instagram':
      return <Instagram className={className} />;
    case 'producthunt':
      return <Rocket className={className} />;
    case 'peerlist':
      return <Users className={className} />;
  }
}
