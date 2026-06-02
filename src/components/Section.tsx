import { type FC } from 'react';
import { CodeBlock } from './CodeBlock';
import type { Pattern } from '../content/patterns';

interface SectionProps {
  readonly pattern: Pattern;
}

export const Section: FC<SectionProps> = ({ pattern }) => (
  <section id={pattern.id} className="scroll-mt-24">
    <h2 className="group mt-16 mb-4 text-2xl font-semibold tracking-tight text-[#0a0a0a]">
      <a
        href={`#${pattern.id}`}
        className="no-underline hover:underline underline-offset-4 text-[#0a0a0a]"
      >
        {pattern.title}
      </a>
      <a
        href={`#${pattern.id}`}
        className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-[#d1d5db] hover:text-[#6b7280] no-underline text-xl align-middle"
        aria-label={`Link to ${pattern.title}`}
      >
        #
      </a>
    </h2>
    <p className="text-[#4b5563] leading-relaxed mb-4">{pattern.blurb}</p>
    <CodeBlock code={pattern.code} language="typescript" />
    <div className="flex items-start gap-3 rounded-md border border-[#e5e7eb] bg-[#fafafa] p-4 text-sm text-[#6b7280] leading-relaxed">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mt-0.5 shrink-0 text-[#9ca3af]"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
      <span>{pattern.note}</span>
    </div>
  </section>
);
