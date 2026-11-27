export type RoleLens = 'backend' | 'ai' | 'fullstack';

export const DEFAULT_ROLE: RoleLens = 'backend';

export const ROLE_LENSES: { id: RoleLens; label: string }[] = [
  { id: 'backend', label: 'Backend' },
  { id: 'ai', label: 'AI & LLMs' },
  { id: 'fullstack', label: 'Full-Stack' },
];

export const isRoleLens = (value: string | null): value is RoleLens =>
  value !== null && ROLE_LENSES.some((r) => r.id === value);

export type SectionId =
  | 'hero'
  | 'about'
  | 'approach'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'creative'
  | 'contact';

export interface SectionMeta {
  id: SectionId;
  label: string;
  inNav: boolean;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'hero', label: 'Home', inNav: false },
  { id: 'about', label: 'About', inNav: true },
  { id: 'approach', label: 'Approach', inNav: true },
  { id: 'experience', label: 'Experience', inNav: true },
  { id: 'skills', label: 'Skills', inNav: true },
  { id: 'projects', label: 'Projects', inNav: true },
  { id: 'creative', label: 'Beyond code', inNav: false },
  { id: 'contact', label: 'Contact', inNav: true },
];
