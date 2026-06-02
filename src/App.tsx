import { useState, useCallback, type FC } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Toc } from './components/Toc';
import { Section } from './components/Section';
import { patterns } from './content/patterns';

const App: FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMenuToggle = useCallback(() => setMobileOpen((prev) => !prev), []);
  const handleMenuClose = useCallback(() => setMobileOpen(false), []);

  return (
    <div className="min-h-screen bg-white">
      <Header onMenuToggle={handleMenuToggle} />
      <Sidebar mobileOpen={mobileOpen} onClose={handleMenuClose} />

      {/* Main content area */}
      <main className="lg:pl-64 xl:pr-56">
        <div className="max-w-[720px] mx-auto px-6 py-8">
          {/* Hero / intro */}
          <section className="pb-10 mb-10 border-b border-[#e5e7eb]">
            <h1 className="text-4xl font-bold tracking-tight text-[#0a0a0a] mb-4">
              Functional Patterns
            </h1>
            <p className="text-lg text-[#4b5563] leading-relaxed max-w-[600px]">
              A concise guide to functional programming patterns in TypeScript.
              Each pattern includes a short explanation, a syntax-highlighted
              code example, and practical advice on when to reach for it.
            </p>
            <p className="mt-4 text-sm text-[#9ca3af]">
              No classes. No mutations. Just pure, composable functions.
            </p>
          </section>

          {/* Pattern sections */}
          {patterns.map((p) => (
            <Section key={p.id} pattern={p} />
          ))}

          {/* Footer */}
          <footer className="mt-20 pt-8 border-t border-[#e5e7eb] text-center text-sm text-[#9ca3af]">
            <p>
              Built with React + Vite + Tailwind CSS ·{' '}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#6b7280]"
              >
                Source on GitHub
              </a>
            </p>
          </footer>
        </div>
      </main>

      <Toc />
    </div>
  );
};

export default App;
