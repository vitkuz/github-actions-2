import { type FC, useEffect, useState } from 'react';
import { patterns } from '../content/patterns';

interface SidebarProps {
  readonly mobileOpen: boolean;
  readonly onClose: () => void;
}

export const Sidebar: FC<SidebarProps> = ({ mobileOpen, onClose }) => {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );

    const elements = patterns.map((p) => document.getElementById(p.id)).filter(Boolean);
    for (const el of elements) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleClick = (id: string) => {
    onClose();
    setActiveId(id);
  };

  const nav = (
    <nav className="flex flex-col gap-1">
      <span className="px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#9ca3af]">
        Patterns
      </span>
      {patterns.map((p) => (
        <a
          key={p.id}
          href={`#${p.id}`}
          onClick={(e) => {
            e.preventDefault();
            handleClick(p.id);
            document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`block rounded-md px-3 py-1.5 text-sm transition-colors ${
            activeId === p.id
              ? 'bg-[#f3f4f6] text-[#0a0a0a] font-medium'
              : 'text-[#6b7280] hover:text-[#0a0a0a] hover:bg-[#f9fafb]'
          }`}
        >
          {p.title}
        </a>
      ))}
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed top-16 left-0 bottom-0 w-64 overflow-y-auto border-r border-[#e5e7eb] px-6 py-8">
        {nav}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm"
            onClick={onClose}
          />
          <aside className="fixed top-0 left-0 bottom-0 w-64 bg-white border-r border-[#e5e7eb] px-6 py-8 overflow-y-auto shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm font-semibold text-[#0a0a0a]">Menu</span>
              <button
                type="button"
                onClick={onClose}
                className="text-[#9ca3af] hover:text-[#0a0a0a] transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            {nav}
          </aside>
        </div>
      )}
    </>
  );
};
