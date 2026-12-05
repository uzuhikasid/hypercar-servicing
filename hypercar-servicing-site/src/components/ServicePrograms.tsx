import React from 'react';
import { Check, Clock, ArrowRight, ShieldCheck, Plus } from 'lucide-react';
import {
  SERVICE_TIERS,
  A_LA_CARTE_OPTIONS,
  ServiceTier,
} from '../data/servicingData';

interface ServiceProgramsProps {
  selectedTierId: string;
  onSelectTier: (tierId: string) => void;
  selectedAddOns: string[];
  onToggleAddOn: (addOnId: string) => void;
}

export const ServicePrograms: React.FC<ServiceProgramsProps> = ({
  selectedTierId,
  onSelectTier,
  selectedAddOns,
  onToggleAddOn,
}) => {
  return (
    <section id="programs" className="section-carbon programs-section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">EXAMPLE SERVICE PROGRAMS</div>
          <h2 className="section-title">
            Considered Care.
            <span>For Extraordinary Machines.</span>
          </h2>
          <p className="section-lead">
            Explore six sample care programs and individual servicing options below.
            Select a program or combine add-ons to preview them in the demo booking form.
          </p>
          <p className="sample-content-note">
            <span className="sample-asterisks">***</span>
            Prices, timings, and service intervals are placeholders.
          </p>
        </div>

        <div className="tiers-grid">
          {SERVICE_TIERS.map((tier: ServiceTier) => {
            const isSelected = selectedTierId === tier.id;
            return (
              <article
                key={tier.id}
                className={`tier-card ${tier.featured ? 'is-featured' : ''} ${
                  isSelected ? 'is-selected' : ''
                }`}
              >
                <div className="tier-top">
                  <div className="tier-meta-row">
                    <span className="tier-code">{tier.code}</span>
                    {tier.featured && (
                      <span className="tier-badge">TRACK CARE</span>
                    )}
                  </div>
                  <h3 className="tier-name">{tier.name}</h3>
                  <p className="tier-tagline">{tier.tagline}</p>
                </div>

                <div className="tier-specs-strip">
                  <div>
                    <span className="spec-lbl">Bay Time</span>
                    <span className="spec-val">
                      <Clock size={13} /> {tier.duration}
                    </span>
                  </div>
                  <div>
                    <span className="spec-lbl">Cadence</span>
                    <span className="spec-val">{tier.interval}</span>
                  </div>
                </div>

                <div className="tier-lists">
                  <div className="list-heading">Example Scope</div>
                  <ul className="tier-highlights">
                    {tier.highlights.map((item) => (
                      <li key={item}>
                        <Check size={14} className="check-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="list-heading deliverables-head">
                    Sample Deliverables
                  </div>
                  <ul className="tier-deliverables">
                    {tier.deliverables.map((item) => (
                      <li key={item}>
                        <ShieldCheck size={14} className="shield-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="tier-footer">
                  <div className="tier-price">{tier.priceEstimate}</div>
                  <button
                    type="button"
                    className={`tier-btn ${isSelected ? 'is-active' : ''}`}
                    onClick={() => onSelectTier(tier.id)}
                  >
                    <span>{isSelected ? 'Selected' : 'Try Program'}</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* À La Carte Individual Servicing Options */}
        <div className="alacarte-block">
          <div className="alacarte-header">
            <div>
              <div className="section-kicker">INDIVIDUAL SERVICING OPTIONS</div>
              <h3 className="alacarte-title">
                Targeted Care &amp; Fluid Services
              </h3>
            </div>
            <span className="alacarte-count">
              {selectedAddOns.length > 0
                ? `${selectedAddOns.length} selected for booking preview`
                : 'Select options to include in demo booking'}
            </span>
          </div>

          <div className="alacarte-grid">
            {A_LA_CARTE_OPTIONS.map((opt) => {
              const isChecked = selectedAddOns.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`alacarte-card ${isChecked ? 'is-selected' : ''}`}
                  onClick={() => onToggleAddOn(opt.id)}
                  aria-pressed={isChecked}
                >
                  <div className="alacarte-card-top">
                    <span className="alacarte-cat">{opt.category}</span>
                    <span className="alacarte-toggle">
                      {isChecked ? <Check size={13} /> : <Plus size={13} />}
                    </span>
                  </div>
                  <strong className="alacarte-name">{opt.name}</strong>
                  <p className="alacarte-summary">{opt.summary}</p>
                  <span className="alacarte-price">{opt.estimate}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
