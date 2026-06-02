import { type FC, useEffect, useState } from 'react';
import { patterns } from '../content/patterns';
import type { Pattern } from '../content/patterns';

interface TocHeading {
  readonly id: string;
  readonly title: string;
}

const headingsFromPatterns = (ps: readonly Pattern[]): readonly TocHeading[] =>
  ps.map((p) => ({ id: p.id, title: p.title }));

export const Toc: FC = () => {
  const [activeId, setActiveId] = useState<string>('');
  const tocItems = headingsFromPatterns(patterns);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-10% 0px -80% 0px', threshold: 0 }
    );

    const elements = patterns.map((p) => document.getElementById(p.id)).filter(Boolean);
    for (const el of elements) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  if (tocItems.length === 0) return null;

  return (
    <aside className="hidden xl:block fixed top-24 right-0 w-56 px-4 py-4">
      <span className="text-xs font-semibold uppercase tracking-widest text-[#9ca3af] mb-3 block px-2">
        On this page
      </span>
      <nav className="flex flex-col gap-0.5">
        {tocItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`block rounded-sm px-2 py-1 text-xs leading-snug transition-colors ${
              activeId === item.id
                ? 'text-[#0a0a0a] font-medium border-l-2 border-[#0a0a0a] -ml-[2px] pl-[6px]'
                : 'text-[#9ca3af] hover:text-[#4b5563] border-l-2 border-transparent pl-2'
            }`}
          >
            {item.title}
          </a>
        ))}
      </nav>
    </aside>
  );
};
