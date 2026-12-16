import { useCallback, useEffect, useRef, useState } from 'react';
import type { PackageTierId } from './data/travelData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DestinationsCarousel } from './components/DestinationsCarousel';
import { TrustBar } from './components/TrustBar';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BenefitsSection } from './components/BenefitsSection';
import { AdvantagesGrid } from './components/AdvantagesGrid';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PackagesSection } from './components/PackagesSection';
import { CtaBanner } from './components/CtaBanner';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { SimulationModal } from './components/SimulationModal';
import { ScrollProgress } from './components/ScrollProgress';
import { Toast } from './components/Toast';

export default function App() {
  const [simulatorOpen, setSimulatorOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<string | undefined>(undefined);
  const [selectedPackage, setSelectedPackage] = useState<PackageTierId | undefined>(undefined);
  const [selectedTravelers, setSelectedTravelers] = useState<number | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const openSimulator = (
    destinationId?: string,
    packageId?: PackageTierId,
    travelersCount?: number
  ) => {
    if (destinationId) setSelectedDestination(destinationId);
    if (packageId) setSelectedPackage(packageId);
    if (travelersCount) setSelectedTravelers(travelersCount);
    setSimulatorOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <ScrollProgress />
      <Navbar onOpenSimulator={() => openSimulator()} />

      <main className="flex-1">
        <HeroSection
          onOpenSimulator={(destId, travelersCount) =>
            openSimulator(destId, undefined, travelersCount)
          }
        />
        <DestinationsCarousel
          onSelectDestination={(destId) => openSimulator(destId)}
          onNotify={showToast}
        />
        <TrustBar />
        <TestimonialsSection />
        <BenefitsSection onOpenSimulator={() => openSimulator()} />
        <AdvantagesGrid />
        <HowItWorksSection />
        <PackagesSection
          onSelectPackage={(pkgId, travelersCount) =>
            openSimulator(undefined, pkgId, travelersCount)
          }
        />
        <CtaBanner onOpenSimulator={() => openSimulator()} />
        <AboutSection />
        <FaqSection onOpenSimulator={() => openSimulator()} />
      </main>

      <Footer onOpenSimulator={() => openSimulator()} />

      <SimulationModal
        isOpen={simulatorOpen}
        initialDestinationId={selectedDestination}
        initialPackageId={selectedPackage}
        initialTravelers={selectedTravelers}
        onClose={() => setSimulatorOpen(false)}
        onSubmitted={showToast}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
