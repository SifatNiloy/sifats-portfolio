import React from 'react';
import {
  BarChart3,
  Camera,
  Code2,
  Cpu,
  Database,
  Github,
  Layers,
  Linkedin,
  Palette,
  Server,
  Video,
  Wrench,
  Youtube,
  type LucideProps,
} from 'lucide-react';
import type { SkillCategory, SocialLink } from '../../data/portfolioData';

const SOCIAL_ICONS: Record<SocialLink['icon'], React.FC<LucideProps>> = {
  github: Github,
  linkedin: Linkedin,
  youtube: Youtube,
  camera: Camera,
  palette: Palette,
  video: Video,
};

const SKILL_ICONS: Record<SkillCategory['icon'], React.FC<LucideProps>> = {
  code: Code2,
  server: Server,
  database: Database,
  cpu: Cpu,
  chart: BarChart3,
  layers: Layers,
  tool: Wrench,
};

export const SocialIcon: React.FC<{ name: SocialLink['icon'] } & LucideProps> = ({ name, ...props }) => {
  const Icon = SOCIAL_ICONS[name];
  return <Icon aria-hidden="true" {...props} />;
};

export const SkillIcon: React.FC<{ name: SkillCategory['icon'] } & LucideProps> = ({ name, ...props }) => {
  const Icon = SKILL_ICONS[name];
  return <Icon aria-hidden="true" {...props} />;
};
