export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="font-display text-base font-bold text-white">OptiSkema FTTH</div>
          <p className="text-xs text-slate-400 mt-0.5">
            Skema topologi interaktif Fiber To The Home (FTTH)
          </p>
          <p className="text-xs text-slate-300 mt-1">
            Dibuat oleh Heriadi <span aria-hidden="true" className="mx-1 text-slate-500">·</span> XI TKJ 3 <span aria-hidden="true" className="mx-1 text-slate-500">·</span> Koka TKJ Pak Yaya
          </p>
        </div>

        <nav aria-label="Tautan footer" className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
          <a
            href="#beranda"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('beranda');
            }}
            className="hover:text-white hover:underline underline-offset-4"
          >
            Beranda
          </a>
          <a
            href="#topologi"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('topologi');
            }}
            className="hover:text-white hover:underline underline-offset-4"
          >
            Topologi
          </a>
          <a
            href="#simulasi-nyata"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('simulasi-nyata');
            }}
            className="hover:text-white hover:underline underline-offset-4"
          >
            Simulasi Nyata
          </a>
          <a
            href="#grafik-sinyal"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('grafik-sinyal');
            }}
            className="hover:text-white hover:underline underline-offset-4"
          >
            Grafik Sinyal
          </a>
          <a
            href="#perangkat"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('perangkat');
            }}
            className="hover:text-white hover:underline underline-offset-4"
          >
            Perangkat
          </a>
        </nav>
      </div>
    </footer>
  );
}
