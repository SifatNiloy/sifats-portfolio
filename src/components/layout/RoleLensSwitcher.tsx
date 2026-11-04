import React from 'react';
import { RoleLens } from '../../types';

interface RoleLensSwitcherProps {
  currentRole: RoleLens;
  onRoleChange: (role: RoleLens) => void;
}

const ROLES: { id: RoleLens; label: string; badge: string }[] = [
  { id: 'fullstack', label: 'Full-Stack', badge: 'Frontend & Backend' },
  { id: 'backend', label: 'Backend', badge: 'APIs & Systems' },
  { id: 'ai', label: 'AI & LLMs', badge: 'RAG & Agents' },
  { id: 'mobile', label: 'Mobile App', badge: 'React Native' },
];

export const RoleLensSwitcher: React.FC<RoleLensSwitcherProps> = ({
  currentRole,
  onRoleChange,
}) => {
  return (
    <header className="absolute top-4 right-4 z-40 max-w-[calc(100vw-2rem)] select-none">
      <div className="flex items-center gap-1.5 p-1.5 bg-[#fbfaf6]/95 backdrop-blur-md border-2 border-[#1e293b] rounded-lg shadow-[3px_3px_0px_#1e293b] overflow-x-auto scrollbar-none">
        <span className="hidden md:inline px-2 text-[11px] font-mono text-[#64748b] font-medium border-r border-[#1e293b]/20 whitespace-nowrap">
          FOCUS LENS:
        </span>
        <div className="flex items-center gap-1">
          {ROLES.map((role) => {
            const isActive = currentRole === role.id;
            return (
              <button
                key={role.id}
                onClick={() => onRoleChange(role.id)}
                className={`relative px-2.5 py-1 text-xs font-mono rounded transition-all whitespace-nowrap ${isActive
                    ? 'bg-[#fef08a] text-[#1e293b] font-bold shadow-[1px_1px_0px_#1e293b] border border-[#1e293b]'
                    : 'text-[#475569] hover:text-[#1e293b] hover:bg-[#f4efe6] border border-transparent'
                  }`}
              >
                <span>{role.label}</span>
                {isActive && (
                  <span className="hidden sm:inline ml-1.5 text-[10px] px-1.5 py-0.5 bg-[#2563eb] text-white rounded font-sans font-semibold tracking-tight">
                    {role.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

