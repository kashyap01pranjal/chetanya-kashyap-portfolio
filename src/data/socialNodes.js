import { Github, Linkedin, Code, Instagram, Facebook, MessageSquare, Mail } from 'lucide-react';
import { personal } from './personal';

export const SOCIAL_NODES = [
  {
    id: 'github',
    label: 'GitHub',
    icon: Github,
    color: '#00FF9C',
    position: [-4.2, 1.8, 1.2],
    url: personal.social.github
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: Linkedin,
    color: '#00E5FF',
    position: [0, 2.5, -2.5],
    url: personal.social.linkedin
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    icon: Code,
    color: '#FFB84D',
    position: [4.2, 1.8, 1.2],
    url: personal.social.leetcode
  },
  {
    id: 'email',
    label: 'Email',
    icon: Mail,
    color: '#00E5FF',
    position: [-4.5, -1.8, 1.0],
    url: `mailto:${personal.contact.email}`
  },
  {
    id: 'discord',
    label: 'Discord',
    icon: MessageSquare,
    color: '#00FF9C',
    position: [0, -2.5, -2.5],
    tag: personal.social.discord
  },
  {
    id: 'instagram',
    label: 'Instagram',
    icon: Instagram,
    color: '#EC4899',
    position: [4.5, -1.8, 1.0],
    url: personal.social.instagram
  },
  {
    id: 'facebook',
    label: 'Facebook',
    icon: Facebook,
    color: '#4D7CFE',
    position: [0, 3.2, 2.0],
    url: personal.social.facebook
  }
];
