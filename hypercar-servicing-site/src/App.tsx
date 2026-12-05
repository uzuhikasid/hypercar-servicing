import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HypercarScrollCanvas } from './components/HypercarScrollCanvas';
import { ServicePrograms } from './components/ServicePrograms';
import { SubsystemDiagnostics } from './components/SubsystemDiagnostics';
import { AtelierFacilities } from './components/AtelierFacilities';
import { BookingSection } from './components/BookingSection';

export const App: React.FC = () => {
  const [isOverLightStage, setIsOverLightStage] = useState(true);
  const [selectedTierId, setSelectedTierId] = useState('track-overhaul');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([
    'engine-oil-flush',
    'brake-bleed-pads',
  ]);
  const [activeSubsystemId, setActiveSubsystemId] = useState('monocoque');

  const handleSelectSubsystemFromCanvas = (subsystemId: string) => {
    setActiveSubsystemId(subsystemId);
    const el = document.getElementById('diagnostics');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectTier = (tierId: string) => {
    setSelectedTierId(tierId);
    const el = document.getElementById('book-bay');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleAddOn = (addOnId: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(addOnId)
        ? prev.filter((id) => id !== addOnId)
        : [...prev, addOnId]
    );
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar isOverLightStage={isOverLightStage} />

      <main>
        <HypercarScrollCanvas
          onSelectSubsystem={handleSelectSubsystemFromCanvas}
          onScrollStateChange={setIsOverLightStage}
        />

        <ServicePrograms
          selectedTierId={selectedTierId}
          onSelectTier={handleSelectTier}
          selectedAddOns={selectedAddOns}
          onToggleAddOn={handleToggleAddOn}
        />

        <SubsystemDiagnostics
          activeSubsystemId={activeSubsystemId}
          onChangeSubsystem={setActiveSubsystemId}
        />

        <AtelierFacilities />

        <BookingSection
          selectedTierId={selectedTierId}
          selectedAddOns={selectedAddOns}
        />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-text">
              MONOLITH <strong>ATELIER</strong>
            </span>
            <p>
              A sample hypercar servicing website. All business details are illustrative.
            </p>
          </div>

          <div className="footer-right">
            <span className="footer-note">*** = PLACEHOLDER · DEMO ONLY</span>
            <button
              type="button"
              className="back-to-top-btn"
              onClick={scrollToTop}
            >
              <ArrowUp size={14} />
              <span>Re-Assemble Chassis</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
