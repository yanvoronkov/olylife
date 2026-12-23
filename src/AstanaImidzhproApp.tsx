import React, { useState, useEffect } from 'react';
import { ImidzhproNavbar } from '@/src/components/astana-imidzhpro/Navbar';
import { ImidzhproHero } from '@/src/components/astana-imidzhpro/Hero';
import { AstanaPainPoints } from '@/src/components/astana/PainPoints';
import { AstanaBenefits } from '@/src/components/astana/Benefits';
import { ImidzhproFounderPhoto } from '@/src/components/astana-imidzhpro/FounderPhoto';
import { ImidzhproOfferCta } from '@/src/components/astana-imidzhpro/OfferCta';
import { ImidzhproFooter } from '@/src/components/astana-imidzhpro/Footer';
import { ImidzhproSuccessModal } from '@/src/components/astana-imidzhpro/SuccessModal';
import { ImidzhproPrivacyModal } from '@/src/components/astana-imidzhpro/PrivacyModal';
import { AstanaScrollNavButton } from '@/src/components/astana/ScrollNavButton';
import { initImidzhproTrackingParams } from '@/src/utils/astanaImidzhproTracking';
import { AstanaTrackingData } from '@/src/types/astanaClinic';

/**
 * Корневой компонент лендинга клуба красоты «Имидж Pro» в Астане
 * (yarkozhivi.space/astana-imidzhpro/).
 */
export const AstanaImidzhproApp: React.FC = () => {
  const [tracking, setTracking] = useState<AstanaTrackingData>({
    eventId: '',
    eventSourceUrl: 'https://yarkozhivi.space/astana-imidzhpro/',
    referrer: '',
    userAgent: '',
  });

  const [isPrivacyOpen, setIsPrivacyOpen] = useState<boolean>(false);
  const [successData, setSuccessData] = useState<{
    isOpen: boolean;
    name: string;
    phone: string;
  }>({
    isOpen: false,
    name: '',
    phone: '',
  });

  useEffect(() => {
    const params = initImidzhproTrackingParams();
    setTracking(params);
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('booking-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSuccessSubmit = (data: { name: string; phone: string }) => {
    setSuccessData({
      isOpen: true,
      name: data.name,
      phone: data.phone,
    });
  };

  return (
    <div className="min-h-screen bg-[#F0F7F2] text-[#0A2B1D] font-sans flex flex-col selection:bg-emerald-500 selection:text-white">
      <ImidzhproNavbar onOpenBooking={scrollToBooking} />

      <main className="flex-grow">
        <ImidzhproHero onOpenBooking={scrollToBooking} />
        <AstanaPainPoints />
        <AstanaBenefits />
        <ImidzhproFounderPhoto />
        <ImidzhproOfferCta
          tracking={tracking}
          onSuccess={handleSuccessSubmit}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
        />
      </main>

      <ImidzhproFooter onOpenPrivacy={() => setIsPrivacyOpen(true)} />

      <ImidzhproSuccessModal
        isOpen={successData.isOpen}
        name={successData.name}
        phone={successData.phone}
        onClose={() => setSuccessData((prev) => ({ ...prev, isOpen: false }))}
      />

      <ImidzhproPrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />

      <AstanaScrollNavButton />
    </div>
  );
};

export default AstanaImidzhproApp;
