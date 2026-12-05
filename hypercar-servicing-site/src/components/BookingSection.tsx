import React, { useState, useEffect } from 'react';
import { CheckCircle2, ArrowRight, RotateCcw, Asterisk } from 'lucide-react';
import {
  SERVICE_TIERS,
  ATELIER_LOCATIONS,
  A_LA_CARTE_OPTIONS,
  SAMPLE_VALUE,
} from '../data/servicingData';

interface BookingSectionProps {
  selectedTierId: string;
  selectedAddOns: string[];
}

const SAMPLE_VEHICLES = [
  'Sample Hypercar',
  'Sample Track Car',
  'Sample Collector Car',
  'Bespoke Vehicle',
];

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedTierId,
  selectedAddOns,
}) => {
  const [tierId, setTierId] = useState(selectedTierId || 'track-overhaul');
  const [chassis, setChassis] = useState('');
  const [atelier, setAtelier] = useState('');
  const [vinSuffix, setVinSuffix] = useState('');
  const [mileage, setMileage] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [enclosedPickup, setEnclosedPickup] = useState(true);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (selectedTierId) setTierId(selectedTierId);
  }, [selectedTierId]);

  const selectedTier =
    SERVICE_TIERS.find((tier) => tier.id === tierId) || SERVICE_TIERS[1];
  const selectedLocation = ATELIER_LOCATIONS.find(
    (location) => location.bayCode === atelier
  );
  const selectedAddOnItems = A_LA_CARTE_OPTIONS.filter((opt) =>
    selectedAddOns.includes(opt.id)
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setShowPreview(true);
  };

  return (
    <section id="book-bay" className="section-graphite booking-section">
      <div className="container">
        <div className="booking-grid">
          <div className="booking-copy">
            <div className="section-kicker">SAMPLE BOOKING</div>
            <h2 className="section-title">
              Your Next Chapter.
              <span>Start with a Conversation.</span>
            </h2>
            <p className="section-lead">
              A preview of how a service enquiry could look. Explore the form with
              sample details, or leave the placeholders as they are.
            </p>

            <div className="selected-summary-box">
              <div className="summary-label">SELECTED SAMPLE PROGRAM</div>
              <div className="summary-title">{selectedTier.name}</div>
              <div className="summary-meta">
                <span>Bay time: {selectedTier.duration}</span>
                <span>·</span>
                <span>Estimate: {selectedTier.priceEstimate}</span>
              </div>
              {selectedAddOnItems.length > 0 && (
                <div className="summary-addons">
                  <span className="summary-addons-label">ADDED SERVICES</span>
                  <div className="summary-addons-chips">
                    {selectedAddOnItems.map((item) => (
                      <span key={item.id} className="summary-addon-chip">
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <p className="sample-content-note">
              <span className="sample-asterisks">***</span>
              Placeholder details. No personal information needed.
            </p>
          </div>

          <div className="booking-form-card">
            {showPreview ? (
              <div className="dossier-confirmation" role="status" aria-live="polite">
                <div className="dossier-icon">
                  <CheckCircle2 size={32} />
                </div>
                <div className="dossier-code">SAMPLE REFERENCE // DEMO-***</div>
                <h3>Your Sample Request Preview.</h3>
                <p>
                  This is a demo confirmation, not a reservation. No details have
                  been sent and no service bay has been booked.
                </p>

                <div className="dossier-specs">
                  <div>
                    <span>Program</span>
                    <strong>{selectedTier.name}</strong>
                  </div>
                  <div>
                    <span>Vehicle</span>
                    <strong>{chassis || SAMPLE_VALUE}</strong>
                  </div>
                  <div>
                    <span>Atelier</span>
                    <strong>{selectedLocation?.name || SAMPLE_VALUE}</strong>
                  </div>
                  <div>
                    <span>Preferred Date</span>
                    <strong>{preferredDate || SAMPLE_VALUE}</strong>
                  </div>
                  <div>
                    <span>Added Options</span>
                    <strong>
                      {selectedAddOnItems.length > 0
                        ? selectedAddOnItems.map((i) => i.name).join(', ')
                        : SAMPLE_VALUE}
                    </strong>
                  </div>
                  <div>
                    <span>Transport</span>
                    <strong>
                      {enclosedPickup
                        ? 'Sample enclosed pickup'
                        : 'Sample drop-off'}
                    </strong>
                  </div>
                </div>

                <button
                  type="button"
                  className="reset-booking-btn"
                  onClick={() => setShowPreview(false)}
                >
                  <RotateCcw size={15} />
                  <span>Back to Sample Form</span>
                </button>
              </div>
            ) : (
              <>
                <div className="demo-form-notice" id="demo-form-notice">
                  <Asterisk size={17} aria-hidden="true" />
                  <div>
                    <strong>JUST A DEMO</strong>
                    <p>Nothing is sent or saved. All fields are optional.</p>
                  </div>
                </div>
                <form
                  onSubmit={handleSubmit}
                  className="intake-form"
                  aria-describedby="demo-form-notice"
                  autoComplete="off"
                  noValidate
                >
                  <div className="form-row-2">
                    <label className="field">
                      <span>Vehicle / Chassis</span>
                      <select
                        value={chassis}
                        onChange={(event) => setChassis(event.target.value)}
                      >
                        <option value="">***</option>
                        {SAMPLE_VEHICLES.map((vehicle) => (
                          <option key={vehicle} value={vehicle}>
                            {vehicle}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="field">
                      <span>Service Program</span>
                      <select
                        value={tierId}
                        onChange={(event) => setTierId(event.target.value)}
                      >
                        {SERVICE_TIERS.map((tier) => (
                          <option key={tier.id} value={tier.id}>
                            {tier.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="form-row-3">
                    <label className="field">
                      <span>Atelier</span>
                      <select
                        value={atelier}
                        onChange={(event) => setAtelier(event.target.value)}
                      >
                        <option value="">***</option>
                        {ATELIER_LOCATIONS.map((location) => (
                          <option key={location.bayCode} value={location.bayCode}>
                            {location.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="field">
                      <span>Chassis Reference</span>
                      <input
                        type="text"
                        placeholder="***"
                        value={vinSuffix}
                        onChange={(event) => setVinSuffix(event.target.value)}
                      />
                    </label>
                    <label className="field">
                      <span>Odometer</span>
                      <input
                        type="text"
                        placeholder="***"
                        value={mileage}
                        onChange={(event) => setMileage(event.target.value)}
                      />
                    </label>
                  </div>

                  <div className="form-row-3">
                    <label className="field">
                      <span>Your Name</span>
                      <input
                        type="text"
                        placeholder="***"
                        value={ownerName}
                        onChange={(event) => setOwnerName(event.target.value)}
                      />
                    </label>
                    <label className="field">
                      <span>Contact Email</span>
                      <input
                        type="email"
                        placeholder="***"
                        value={contactEmail}
                        onChange={(event) => setContactEmail(event.target.value)}
                      />
                    </label>
                    <label className="field">
                      <span>Preferred Date</span>
                      <input
                        type="text"
                        placeholder="***"
                        value={preferredDate}
                        onChange={(event) => setPreferredDate(event.target.value)}
                      />
                    </label>
                  </div>

                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={enclosedPickup}
                      onChange={(event) => setEnclosedPickup(event.target.checked)}
                    />
                    <span>Include enclosed transport in the sample request</span>
                  </label>
                  <button type="submit" className="submit-intake-btn">
                    <span>Preview Sample Request</span>
                    <ArrowRight size={16} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
