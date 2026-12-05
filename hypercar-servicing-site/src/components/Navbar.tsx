import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  isOverLightStage: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ isOverLightStage }) => {
  return (
    <header
      className={`site-nav ${isOverLightStage ? 'nav-studio' : 'nav-carbon'}`}
    >
      <div className="nav-inner">
        <a href="#architecture" className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-text">
            MONOLITH <strong>ATELIER</strong>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#architecture">Disassembly</a>
          <a href="#programs">Service Programs</a>
          <a href="#diagnostics">Diagnostics</a>
          <a href="#facilities">Ateliers</a>
        </nav>

        <a href="#book-bay" className="nav-cta">
          <span>Try Booking</span>
          <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
};
