import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppViewId = 'nyata' | 'skema' | 'grafik' | 'materi';

interface NavbarProps {
  activeView: AppViewId;
  onSelectView: (view: AppViewId) => void;
  onStartMysteryFault: () => void;
}

const NAV_ITEMS: Array<{ id: AppViewId; label: string }> = [
  { id: 'nyata', label: 'Simulasi Nyata' },
  { id: 'skema', label: 'Skema Alur' },
  { id: 'grafik', label: 'Grafik Sinyal' },
  { id: 'materi', label: 'Alat & Diagnosa' },
];

export default function Navbar({
  activeView,
  onSelectView,
  onStartMysteryFault,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleChooseView = (view: AppViewId) => {
    onSelectView(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleChooseView('nyata')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 rounded-sm"
        >
          Belajar FTTH
        </button>

        {/* Zone 2: 4 concise single-line text nav items */}
        <nav
          aria-label="Navigasi tampilan belajar"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleChooseView(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:text-slate-900 hover:underline underline-offset-4 decoration-sky-600 ${
                  isActive
                    ? 'text-sky-700 font-semibold underline decoration-2'
                    : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartMysteryFault();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            Acak Kasus
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleChooseView(item.id)}
                className={`w-full text-left block px-3 py-2 text-sm font-medium rounded-md cursor-pointer ${
                  isActive
                    ? 'bg-sky-50 text-sky-800 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartMysteryFault();
            }}
            className="w-full mt-2 px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg text-center cursor-pointer"
          >
            Acak Kasus
          </button>
        </nav>
      )}
    </header>
  );
}
