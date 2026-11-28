import { Calculator, Compass, MapPin, UserCheck } from 'lucide-react';

interface MobileBottomNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function MobileBottomNav({ activeSection, onNavigate }: MobileBottomNavProps) {
  const tabs = [
    { id: 'ride-board', label: 'Board', icon: Compass },
    { id: 'campus-map', label: 'Map', icon: MapPin },
    { id: 'fuel-splitter', label: 'Split', icon: Calculator },
    { id: 'my-posts', label: 'My Posts', icon: UserCheck },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#091013]/95 backdrop-blur-md grid grid-cols-4 items-center"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = activeSection === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            className={`h-full flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              active
                ? 'text-teal-700 dark:text-teal-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
