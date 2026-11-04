import React from 'react';
import { Eye, MousePointer, MousePointer2 } from 'lucide-react';

interface CursorAndQuickViewDockProps {
  cursorEnabled: boolean;
  onToggleCursor: () => void;
  onOpenQuickView: () => void;
  scrollProgress: number; // 0 to 1
}

export const CursorAndQuickViewDock: React.FC<CursorAndQuickViewDockProps> = ({
  cursorEnabled,
  onToggleCursor,
  onOpenQuickView,
  scrollProgress,
}) => {
  return (
    <aside aria-label="Controls Dock" className="fixed bottom-5 left-5 z-50 flex flex-col gap-2 select-none">
      <div className="flex items-center gap-2">
        {/* Toggle Custom Cursor Button */}
        <button
          onClick={onToggleCursor}
          title={cursorEnabled ? 'Switch to default browser cursor' : 'Enable interactive sketch cursor'}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#fbfaf6] hover:bg-white text-[#1e293b] text-xs font-mono font-medium border-2 border-[#1e293b] rounded shadow-[2px_2px_0px_#1e293b] hover:shadow-[3px_3px_0px_#1e293b] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#1e293b] transition-all"
        >
          {cursorEnabled ? (
            <>
              <MousePointer2 className="w-3.5 h-3.5 text-[#2563eb]" />
              <span className="hidden sm:inline">DISABLE CURSOR</span>
              <span className="sm:hidden">CURSOR OFF</span>
            </>
          ) : (
            <>
              <MousePointer className="w-3.5 h-3.5 text-[#2563eb]" />
              <span className="hidden sm:inline">ENABLE CURSOR</span>
              <span className="sm:hidden">CURSOR ON</span>
            </>
          )}
        </button>

        {/* Recruiter Quick View Pill Button */}
        <button
          onClick={onOpenQuickView}
          title="Open printable 1-page categorized resume view"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#fef08a] hover:bg-[#fde047] text-[#1e293b] text-xs font-mono font-semibold border-2 border-[#1e293b] rounded-full shadow-[2px_2px_0px_#1e293b] hover:shadow-[3px_3px_0px_#1e293b] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_#1e293b] transition-all"
        >
          <Eye className="w-3.5 h-3.5 text-[#1e293b]" />
          <span>RECRUITER QUICK VIEW</span>
        </button>
      </div>

      {/* Miniature Horizontal Global Scroll Progress Bar */}
      <div className="flex items-center gap-2">
        <div
          className="w-[120px] h-[6px] bg-[#e2d9cc] rounded-full overflow-hidden border border-[#1e293b]"
          title={`Page scroll: ${Math.round(scrollProgress * 100)}%`}
        >
          <div
            className="h-full bg-[#2563eb] transition-all duration-75 ease-out rounded-full"
            style={{ width: `${Math.min(scrollProgress * 100, 100)}%` }}
          />
        </div>
        <span className="text-[10px] font-mono text-[#64748b]">
          {Math.round(scrollProgress * 100)}%
        </span>
      </div>
    </aside>
  );
};
