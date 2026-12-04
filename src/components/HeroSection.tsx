import { useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';

interface HeroSectionProps {
  onStartTopology: () => void;
  onJumpToSimulator: () => void;
}

export default function HeroSection({
  onStartTopology,
  onJumpToSimulator,
}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="beranda"
      aria-label="Pengantar topologi teknologi FTTH"
      className="bg-white border-b border-slate-200 scroll-mt-20"
    >
      {/* Author & Class Credit Strip (Immediately visible at top) */}
      <div className="bg-sky-50/90 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-sky-900">
            Dibuat oleh Heriadi{' '}
            <span aria-hidden="true" className="mx-1 text-sky-400">·</span>{' '}
            XI TKJ 3{' '}
            <span aria-hidden="true" className="mx-1 text-sky-400">·</span>{' '}
            Koka TKJ Pak Yaya
          </span>
          <span className="text-slate-600">
            Topologi Jaringan Fiber To The Home (FTTH)
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-12">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-sky-700 mb-2">
              Arsitektur Jaringan Akses Optik Pasif (PON)
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
              Skema Topologi Teknologi Fiber To The Home (FTTH)
            </h1>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-xl">
              Pelajari bagaimana sinyal cahaya laser dari kantor penyedia internet (<strong className="font-semibold text-slate-800">OLT</strong>) disalurkan melalui kabel kaca hingga terbagi ke rumah pelanggan (<strong className="font-semibold text-slate-800">ONT</strong>) tanpa membutuhkan listrik di sepanjang jalan.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartTopology}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                Telusuri Topologi 8 Titik
              </button>
              <button
                type="button"
                onClick={onJumpToSimulator}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                Simulasi Alat Ukur OPM
                <ArrowDownRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[240px] lg:min-h-[320px] rounded-xl border border-slate-200 bg-slate-100 overflow-hidden relative">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/ftth_hero_architecture_1796354349748.jpg"
                  alt="Ilustrasi arsitektur topologi jaringan Fiber To The Home dari sentral ISP hingga rumah pelanggan"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-900 text-white">
                  <div className="font-display text-lg font-bold">Arsitektur End-to-End FTTH</div>
                  <p className="text-xs text-slate-300 mt-1">OLT → ODF → Feeder → ODC → Distribusi → ODP → Drop → ONT</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-4 pt-8">
                <p className="text-xs font-medium text-white">
                  Alur Sinyal Optik: Sentral ISP (OLT) → Lemari Pembagi (ODC) → Tiang (ODP) → Modem Rumah (ONT)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Optical Spec Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-slate-200">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Cahaya Download / Upload</div>
            <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
              1490 / 1310 nm
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Jarak Jangkau Maksimal</div>
            <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
              Hingga 20 km
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Pembagian per Port OLT</div>
            <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-sky-700 tabular-nums">
              32 – 64 Rumah
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-500">Sinyal Ideal di Modem</div>
            <div className="mt-1 font-mono text-lg sm:text-xl font-bold text-emerald-700 tabular-nums">
              -15 s.d. -24 dBm
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
