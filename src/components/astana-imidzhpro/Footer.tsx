import React from 'react';
import { IMIDZHPRO_CONFIG } from '@/src/config/astanaImidzhpro';
import { MapPin, Instagram, FileText } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export const ImidzhproFooter: React.FC<FooterProps> = ({ onOpenPrivacy }) => {
  return (
    <footer className="bg-[#0A2B1D] text-emerald-100/90 pt-14 pb-10 border-t border-emerald-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-emerald-800/40">
          {/* Колонка 1: Бренд */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-8">
            <div>
              <img
                src={IMIDZHPRO_CONFIG.logoGoldSrc}
                alt={IMIDZHPRO_CONFIG.clinicFullName}
                className="h-14 sm:h-16 w-auto object-contain shrink-0"
              />
            </div>

            <div className="space-y-2.5 text-xs pt-2">
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="flex items-center gap-1.5 text-emerald-300 hover:text-white transition-colors cursor-pointer group"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-400 group-hover:text-emerald-300" />
                <span className="underline underline-offset-4 decoration-emerald-700 hover:decoration-white">
                  Политика конфиденциальности
                </span>
              </button>
              <p className="text-emerald-300/60 text-[11px] sm:text-xs">
                © {new Date().getFullYear()} {IMIDZHPRO_CONFIG.clinicFullName}. Все права защищены.
              </p>
            </div>
          </div>

          {/* Колонка 2: Контакты */}
          <div className="md:col-span-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Контакты в Астане
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{IMIDZHPRO_CONFIG.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={IMIDZHPRO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-emerald-300 transition-colors font-medium"
                >
                  {IMIDZHPRO_CONFIG.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-[11px] text-emerald-400/50 leading-relaxed max-w-4xl mx-auto">
          Информация на сайте не является публичной офертой. Имеются противопоказания (беременность, наличие кардиостимулятора, острые воспалительные процессы). Требуется консультация специалиста.
        </div>
      </div>
    </footer>
  );
};
