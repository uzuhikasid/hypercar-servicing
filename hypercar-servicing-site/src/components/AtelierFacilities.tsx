import React from 'react';
import { MapPin, Truck, Shield, Lock } from 'lucide-react';
import { ATELIER_LOCATIONS, SAMPLE_VALUE } from '../data/servicingData';

export const AtelierFacilities: React.FC = () => {
  return (
    <section id="facilities" className="section-carbon facilities-section">
      <div className="container">
        <div className="metrics-banner" aria-label="Placeholder facility specifications">
          <div className="metric-block">
            <div className="metric-big">{SAMPLE_VALUE}</div>
            <div className="metric-cap">Alignment Tolerance</div>
          </div>
          <div className="metric-block">
            <div className="metric-big">{SAMPLE_VALUE}</div>
            <div className="metric-cap">Cleanroom Standard</div>
          </div>
          <div className="metric-block">
            <div className="metric-big">{SAMPLE_VALUE}</div>
            <div className="metric-cap">Inspection Points</div>
          </div>
          <div className="metric-block">
            <div className="metric-big">{SAMPLE_VALUE}</div>
            <div className="metric-cap">Transport Coverage</div>
          </div>
        </div>

        <div className="section-header facilities-header">
          <div className="section-kicker">THE ATELIER CONCEPT</div>
          <h2 className="section-title">
            A Space for Exceptional Care.
            <span>Down to the Last Detail.</span>
          </h2>
          <p className="section-lead">
            Example atelier profiles. Cities, addresses, and facility details are
            left as placeholders for this sample website.
          </p>
        </div>

        <div className="locations-grid">
          {ATELIER_LOCATIONS.map((location) => (
            <div key={location.bayCode} className="location-card">
              <div className="loc-top">
                <span className="loc-code">{location.displayCode}</span>
                <MapPin size={16} className="loc-pin" />
              </div>
              <h3 className="loc-city">{location.name}</h3>
              <p className="loc-specialty">{location.specialty}</p>
              <div className="loc-meta">
                <span>City / Country · {location.city}</span>
                <span>Service Bays · {location.bays}</span>
                <span>Address · {location.address}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="logistics-strip">
          <div className="logistics-item">
            <Truck size={18} />
            <div>
              <strong>Enclosed Transport</strong>
              <span>Loading clearance · {SAMPLE_VALUE}</span>
            </div>
          </div>
          <div className="logistics-item">
            <Lock size={18} />
            <div>
              <strong>Private Vehicle Storage</strong>
              <span>Storage availability · {SAMPLE_VALUE}</span>
            </div>
          </div>
          <div className="logistics-item">
            <Shield size={18} />
            <div>
              <strong>Transit Protection</strong>
              <span>Coverage details · {SAMPLE_VALUE}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
