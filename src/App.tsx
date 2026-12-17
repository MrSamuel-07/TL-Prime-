import { useCallback, useEffect, useRef, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection, Footer, type ModalType } from './components/FinalCtaAndFooter';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowAndReviewsSection } from './components/HowAndReviewsSection';
import { LegalModal } from './components/LegalModal';
import { MobileDock } from './components/MobileDock';
import { ServicesSection } from './components/ServicesSection';
import { SymptomsSection } from './components/SymptomsSection';
import { TrustStrip } from './components/TrustStrip';
import type { ServiceOption } from './data/hvacData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption>('AC repair');
  const [hasPickedSymptom, setHasPickedSymptom] = useState(false);
  const [hasUserSelectedService, setHasUserSelectedService] = useState(false);
  const [isTypingInForm, setIsTypingInForm] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ('IntersectionObserver' in window && !prefersReduced) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      items.forEach((el) => io.observe(el));
      return () => io.disconnect();
    }

    items.forEach((el) => el.classList.add('in'));
    return undefined;
  }, []);

  const handleSelectSymptom = (service: ServiceOption) => {
    setSelectedService(service);
    setHasPickedSymptom(true);
    setHasUserSelectedService(true);
  };

  const handleBookFromService = (service: ServiceOption) => {
    setSelectedService(service);
    setHasUserSelectedService(true);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectFromForm = (service: ServiceOption) => {
    setSelectedService(service);
    setHasUserSelectedService(true);
  };

  const handleOpenModal = useCallback(
    (modal: Exclude<ModalType, null>, triggerEl: HTMLButtonElement) => {
      lastFocusRef.current = triggerEl;
      setActiveModal(modal);
    },
    [],
  );

  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
    lastFocusRef.current?.focus();
    lastFocusRef.current = null;
  }, []);

  return (
    <>
      <Header />

      <main id="top">
        <Hero />
        <TrustStrip />
        <SymptomsSection
          selectedService={selectedService}
          hasPickedSymptom={hasPickedSymptom || hasUserSelectedService}
          onSelectSymptom={handleSelectSymptom}
        />
        <ServicesSection onBookService={handleBookFromService} />
        <HowAndReviewsSection />
        <BookingSection
          selectedService={selectedService}
          onSelectService={handleSelectFromForm}
          onTypingChange={setIsTypingInForm}
        />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer onOpenModal={handleOpenModal} />
      <MobileDock hidden={isTypingInForm || activeModal !== null} />
      <LegalModal activeModal={activeModal} onClose={handleCloseModal} />
    </>
  );
}
