import React from 'react';
import { MapPin, Instagram, Navigation } from 'lucide-react';
import { IMIDZHPRO_CONFIG } from '@/src/config/astanaImidzhpro';

export const ImidzhproFounderPhoto: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#FAFCFB] relative overflow-hidden border-y border-emerald-100/80">
      <div className="absolute inset-0 bg-[radial-gradient(#0A2B1D_0.75px,transparent_0.75px)] [background-size:28px_28px] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 -left-32 w-96 h-96 bg-teal-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Левая колонка: Фото в мокапе iPhone (Space Gray / Metallic Titanium) */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-full max-w-[280px] sm:max-w-[305px] aspect-[9/19.2] rounded-[52px] p-[9px] sm:p-[10px] bg-gradient-to-tr from-[#6E7378] via-[#A5ABB0] to-[#E2E6EA] shadow-[0_30px_70px_-12px_rgba(15,23,42,0.45),0_0_0_1px_rgba(255,255,255,0.5)_inset,0_0_0_1px_rgba(0,0,0,0.15)] select-none">
              <div className="absolute -left-[4.5px] top-24 w-[4px] h-7 bg-gradient-to-r from-[#8C9197] to-[#B0B5BA] rounded-l-xs shadow-xs" />
              <div className="absolute -left-[4.5px] top-35 w-[4px] h-12 bg-gradient-to-r from-[#8C9197] to-[#B0B5BA] rounded-l-xs shadow-xs" />
              <div className="absolute -left-[4.5px] top-50 w-[4px] h-12 bg-gradient-to-r from-[#8C9197] to-[#B0B5BA] rounded-l-xs shadow-xs" />
              <div className="absolute -right-[4.5px] top-36 w-[4px] h-16 bg-gradient-to-l from-[#8C9197] to-[#B0B5BA] rounded-r-xs shadow-xs" />

              <div className="w-full h-full rounded-[43px] p-[2.5px] bg-[#0E1013] relative flex flex-col justify-between overflow-hidden shadow-inner">
                {/* Dynamic Island */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-22 h-[18px] bg-black rounded-full z-30 flex items-center justify-between px-2 shadow-sm">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#181D26] border border-[#2B3240]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/90 animate-pulse" />
                </div>

                {/* Фотография внутри экрана */}
                <div className="relative w-full h-full rounded-[41px] overflow-hidden bg-black">
                  <img
                    src={IMIDZHPRO_CONFIG.founderPhotoSrc}
                    alt={`${IMIDZHPRO_CONFIG.founderName} — ${IMIDZHPRO_CONFIG.clinicFullName}`}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none rounded-[41px]" />
                </div>

                {/* Home Bar */}
                <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-white/40 rounded-full z-20" />
              </div>
            </div>

            <div className="text-center mt-5 max-w-[320px] space-y-1">
              <p className="text-base sm:text-lg font-bold text-[#0A2B1D] leading-snug">
                {IMIDZHPRO_CONFIG.founderName}
              </p>
              <a
                href={IMIDZHPRO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-900 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{IMIDZHPRO_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Правая колонка: Контакты и карта */}
          <div className="lg:col-span-8 space-y-6">
            <div className="p-4 sm:p-7 lg:p-10 rounded-[28px] sm:rounded-[36px] bg-gradient-to-b from-white/95 via-white/85 to-[#F0F7F2]/90 backdrop-blur-md border border-white/90 shadow-2xl shadow-emerald-950/10 space-y-4 sm:space-y-6 relative overflow-hidden">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0A2B1D] tracking-tight">
                  Салон «Имидж Pro»
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 text-base">
                <div className="md:col-span-7 flex items-center gap-2.5 sm:gap-3.5 p-3 sm:p-4 md:p-5 rounded-[18px] sm:rounded-[22px] bg-gradient-to-b from-[#F2F8F4] to-white border border-emerald-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] sm:text-xs text-slate-500 font-medium block">Адрес</span>
                    <span className="font-bold text-[#0A2B1D] block text-xs sm:text-sm md:text-base leading-tight">
                      {IMIDZHPRO_CONFIG.fullAddress}
                    </span>
                  </div>
                </div>

                <div className="md:col-span-5 flex items-center gap-2.5 sm:gap-3.5 p-3 sm:p-4 md:p-5 rounded-[18px] sm:rounded-[22px] bg-gradient-to-b from-[#F2F8F4] to-white border border-emerald-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] sm:text-xs text-slate-500 font-medium block">Instagram</span>
                    <a
                      href={IMIDZHPRO_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0A2B1D] hover:text-emerald-700 transition-colors block text-xs sm:text-sm md:text-base leading-tight truncate"
                    >
                      {IMIDZHPRO_CONFIG.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] overflow-hidden p-1.5 bg-white border border-emerald-200/90 shadow-md">
                <iframe
                  title="Карта расположения салона Имидж Pro в Астане"
                  src={IMIDZHPRO_CONFIG.yandexMapEmbedUrl}
                  className="w-full h-72 sm:h-80 rounded-[20px] border-0"
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              <div className="pt-1">
                <a
                  href={IMIDZHPRO_CONFIG.twoGisMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold text-emerald-950 bg-white/90 hover:bg-white border border-emerald-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  <Navigation className="w-4 h-4 text-emerald-700" />
                  <span>Открыть в 2GIS</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
