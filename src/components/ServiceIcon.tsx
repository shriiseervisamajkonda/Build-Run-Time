import {
  Clapperboard,
  Code2,
  Globe,
  Layers,
  PenTool,
  Smartphone,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

const iconMap = {
  'website-development': Globe,
  'mobile-app-development': Smartphone,
  'ui-ux-design': Layers,
  'logo-brand-identity': Sparkles,
  'video-motion-graphics': Clapperboard,
  'digital-solutions-automation': Zap,
  'full-stack-web': Code2,
  'graphic-design': PenTool,
  'software-development': Terminal,
} as const;

export function ServiceIcon({ id }: { id: string }) {
  const Icon = iconMap[id as keyof typeof iconMap] ?? Layers;
  return (
    <span className="service-badge" aria-hidden="true">
      <Icon size={24} strokeWidth={1.85} />
    </span>
  );
}
