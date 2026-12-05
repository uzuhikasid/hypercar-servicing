import React from 'react';
import { Gauge, Cpu, Wrench, Activity, Droplets, Zap } from 'lucide-react';
import { SUBSYSTEM_SPECS } from '../data/servicingData';

interface SubsystemDiagnosticsProps {
  activeSubsystemId: string;
  onChangeSubsystem: (id: string) => void;
}

const ICONS: Record<string, React.ReactNode> = {
  monocoque: <Cpu size={16} />,
  fluids: <Droplets size={16} />,
  braking: <Wrench size={16} />,
  powertrain: <Gauge size={16} />,
  electrical: <Zap size={16} />,
  aero: <Activity size={16} />,
};

export const SubsystemDiagnostics: React.FC<SubsystemDiagnosticsProps> = ({
  activeSubsystemId,
  onChangeSubsystem,
}) => {
  const active =
    SUBSYSTEM_SPECS.find((s) => s.id === activeSubsystemId) || SUBSYSTEM_SPECS[0];

  return (
    <section id="diagnostics" className="section-graphite diagnostics-section">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">EXAMPLE INSPECTION DETAILS</div>
          <h2 className="section-title">
            An Inside Look.
            <span>Every Detail, Considered.</span>
          </h2>
          <p className="section-lead">
            Explore the example inspection areas. Specifications and methods
            marked *** are sample placeholders, not manufacturer data.
          </p>
        </div>

        <div className="diagnostics-shell">
          <div className="diag-tabs" role="tablist" aria-label="Hypercar subsystems">
            {SUBSYSTEM_SPECS.map((sub) => {
              const isActive = sub.id === active.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`diag-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => onChangeSubsystem(sub.id)}
                >
                  <span className="diag-tab-icon">{ICONS[sub.id]}</span>
                  <div className="diag-tab-text">
                    <span className="diag-tab-code">{sub.code}</span>
                    <span className="diag-tab-name">{sub.name}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="diag-panel" role="tabpanel">
            <div className="diag-panel-top">
              <div>
                <div className="diag-panel-code">{active.code}</div>
                <h3 className="diag-panel-title">{active.name}</h3>
                <p className="diag-panel-summary">{active.summary}</p>
              </div>

              <div className="diag-kpi-stack">
                <div className="diag-kpi">
                  <span className="kpi-lbl">Target Tolerance</span>
                  <span className="kpi-val">{active.tolerance}</span>
                </div>
                <div className="diag-kpi">
                  <span className="kpi-lbl">Recommended Cadence</span>
                  <span className="kpi-val">{active.interval}</span>
                </div>
                <div className="diag-kpi">
                  <span className="kpi-lbl">Primary Instrumentation</span>
                  <span className="kpi-val kpi-equip">{active.equipment}</span>
                </div>
              </div>
            </div>

            <div className="diag-table-wrap">
              <table className="diag-table">
                <thead>
                  <tr>
                    <th>Inspection Area</th>
                    <th>Target Value</th>
                    <th>Method</th>
                  </tr>
                </thead>
                <tbody>
                  {active.checks.map((row) => (
                    <tr key={row.parameter}>
                      <td className="td-param">{row.parameter}</td>
                      <td className="td-std">{row.standard}</td>
                      <td className="td-method">{row.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
