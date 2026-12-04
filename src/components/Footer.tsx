import { AppViewId } from './Navbar';

interface FooterProps {
  onSelectView: (view: AppViewId) => void;
}

export default function Footer({ onSelectView }: FooterProps) {
  const goTo = (view: AppViewId) => {
    onSelectView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="font-display text-base font-bold text-white">Belajar FTTH</div>
          <p className="text-xs text-slate-400 mt-0.5">
            Media belajar interaktif jaringan Fiber To The Home untuk siswa SMK TJKT
          </p>
          <p className="text-xs text-slate-300 mt-1">
            Dibuat oleh Heriadi <span aria-hidden="true" className="mx-1 text-slate-500">·</span> XI TKJ 3 <span aria-hidden="true" className="mx-1 text-slate-500">·</span> Koka TKJ Pak Yaya
          </p>
        </div>

        <nav aria-label="Tautan footer" className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
          <button
            type="button"
            onClick={() => goTo('nyata')}
            className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
          >
            Simulasi Nyata
          </button>
          <button
            type="button"
            onClick={() => goTo('skema')}
            className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
          >
            Skema Alur
          </button>
          <button
            type="button"
            onClick={() => goTo('grafik')}
            className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
          >
            Grafik Sinyal
          </button>
          <button
            type="button"
            onClick={() => goTo('materi')}
            className="hover:text-white hover:underline underline-offset-4 cursor-pointer"
          >
            Alat &amp; Diagnosa
          </button>
        </nav>
      </div>
    </footer>
  );
}
