export type RoleLens = 'backend' | 'ai' | 'fullstack' | 'mobile' | 'all' | 'qa';

export type SectionId = 
  | 'hero' 
  | 'about' 
  | 'metaphor' 
  | 'journey' 
  | 'skills' 
  | 'projects' 
  | 'creative' 
  | 'contact';

export interface SectionMeta {
  id: SectionId;
  label: string;
  tagline: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'hero', label: 'Home', tagline: 'Software & AI Engineer Overview' },
  { id: 'about', label: 'About me', tagline: 'Engineering Philosophy & Background' },
  { id: 'metaphor', label: 'Architecture', tagline: '3-Tier System Architecture' },
  { id: 'journey', label: 'My journey', tagline: 'Career & Engineering Timeline' },
  { id: 'skills', label: 'Skills', tagline: 'Core Technical Stack & Tooling' },
  { id: 'projects', label: 'My projects', tagline: 'Production Systems & Architectures' },
  { id: 'creative', label: 'Beyond code', tagline: 'Technical Communication & Media' },
  { id: 'contact', label: 'Contact', tagline: 'Direct Contact & Executive Resume' },
];

