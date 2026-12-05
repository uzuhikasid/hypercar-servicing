export interface SequencePhase {
  id: string;
  index: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  startFrame: number;
  endFrame: number;
  targetProgress: number;
  telemetry: { label: string; value: string }[];
}

export interface ExplodedCallout {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  subsystemId: string;
  /** Target point on the exploded car (0..1 relative to frame) */
  tx: number;
  ty: number;
  /** Elbow bend point (0..1 relative to frame) */
  ex: number;
  ey: number;
  /** Label card anchor (0..1 relative to frame) */
  lx: number;
  ly: number;
  align: 'left' | 'right' | 'center';
}

export interface ServiceTier {
  id: string;
  code: string;
  name: string;
  tagline: string;
  duration: string;
  interval: string;
  priceEstimate: string;
  featured?: boolean;
  highlights: string[];
  deliverables: string[];
}

export interface AlaCarteOption {
  id: string;
  category: string;
  name: string;
  summary: string;
  estimate: string;
}

export interface SubsystemSpec {
  id: string;
  code: string;
  name: string;
  summary: string;
  tolerance: string;
  interval: string;
  equipment: string;
  checks: {
    parameter: string;
    standard: string;
    method: string;
  }[];
}

// Deliberate sample content, not vehicle specifications or business information.
export const SAMPLE_VALUE = '***';
export const TOTAL_FRAMES = 240;

export const getFramePath = (frameNumber: number): string => {
  const clamped = Math.max(1, Math.min(TOTAL_FRAMES, frameNumber));
  return `/frames/ezgif-frame-${String(clamped).padStart(3, '0')}.jpg`;
};

export const SEQUENCE_PHASES: SequencePhase[] = [
  {
    id: 'intake',
    index: '01',
    label: 'First Inspection',
    title: 'Every Detail Starts Here.',
    subtitle: 'SAMPLE INSPECTION',
    description:
      'An initial look at the bodywork, vehicle condition, and service history. A considered starting point for exceptional care.',
    startFrame: 1,
    endFrame: 48,
    targetProgress: 0.04,
    telemetry: [
      { label: 'Scan Tolerance', value: SAMPLE_VALUE },
      { label: 'Diagnostic Data', value: SAMPLE_VALUE },
      { label: 'Bay Temp', value: SAMPLE_VALUE },
    ],
  },
  {
    id: 'decouple',
    index: '02',
    label: 'Body & Aero',
    title: 'Beyond the Surface.',
    subtitle: 'SAMPLE INSPECTION',
    description:
      'Explore the carbon bodywork and aerodynamic elements as the outer layers separate from the chassis.',
    startFrame: 49,
    endFrame: 112,
    targetProgress: 0.36,
    telemetry: [
      { label: 'Body Panels', value: SAMPLE_VALUE },
      { label: 'Fasteners', value: SAMPLE_VALUE },
      { label: 'Panel Gap', value: SAMPLE_VALUE },
    ],
  },
  {
    id: 'chassis',
    index: '03',
    label: 'Chassis & Brakes',
    title: 'At the Heart of the Structure.',
    subtitle: 'SAMPLE INSPECTION',
    description:
      'A closer look at the monocoque, suspension, and braking components that bring the architecture together.',
    startFrame: 113,
    endFrame: 175,
    targetProgress: 0.62,
    telemetry: [
      { label: 'Chassis Rigidity', value: SAMPLE_VALUE },
      { label: 'Rotor Condition', value: SAMPLE_VALUE },
      { label: 'Hub Torque', value: SAMPLE_VALUE },
    ],
  },
  {
    id: 'powertrain',
    index: '04',
    label: 'Powertrain',
    title: 'The Complete Picture.',
    subtitle: 'SAMPLE INSPECTION',
    description:
      'The fully expanded view reveals the engine, engine oil circuit, brakes, and exhaust across the chassis.',
    startFrame: 176,
    endFrame: 240,
    targetProgress: 0.96,
    telemetry: [
      { label: 'Engine Oil', value: SAMPLE_VALUE },
      { label: 'Brake System', value: SAMPLE_VALUE },
      { label: 'Calibration', value: SAMPLE_VALUE },
    ],
  },
];

export const EXPLODED_CALLOUTS: ExplodedCallout[] = [
  {
    id: 'cockpit-electronics',
    code: '01 / COCKPIT',
    title: 'Cockpit & Telemetry',
    subtitle: `Diagnostics & cabin electronics (${SAMPLE_VALUE})`,
    subsystemId: 'electrical',
    tx: 0.17,
    ty: 0.47,
    ex: 0.17,
    ey: 0.28,
    lx: 0.04,
    ly: 0.28,
    align: 'left',
  },
  {
    id: 'carbon-bodywork',
    code: '02 / BODYWORK',
    title: 'Carbon Body & Aero',
    subtitle: `Panel fitment & weave finish (${SAMPLE_VALUE})`,
    subsystemId: 'monocoque',
    tx: 0.48,
    ty: 0.22,
    ex: 0.39,
    ey: 0.11,
    lx: 0.25,
    ly: 0.11,
    align: 'left',
  },
  {
    id: 'engine-oil',
    code: '03 / ENGINE OIL',
    title: 'Engine Oil & Powertrain',
    subtitle: `Dry-sump oil, filters & valve check (${SAMPLE_VALUE})`,
    subsystemId: 'fluids',
    tx: 0.85,
    ty: 0.44,
    ex: 0.85,
    ey: 0.16,
    lx: 0.77,
    ly: 0.16,
    align: 'right',
  },
  {
    id: 'brakes-calipers',
    code: '04 / BRAKES',
    title: 'Brakes & Calipers',
    subtitle: `Carbon-ceramic discs, pads & fluid (${SAMPLE_VALUE})`,
    subsystemId: 'braking',
    tx: 0.35,
    ty: 0.65,
    ex: 0.35,
    ey: 0.86,
    lx: 0.22,
    ly: 0.86,
    align: 'left',
  },
  {
    id: 'monocoque-chassis',
    code: '05 / CHASSIS',
    title: 'Monocoque & Suspension',
    subtitle: `Structural tub & ride geometry (${SAMPLE_VALUE})`,
    subsystemId: 'monocoque',
    tx: 0.52,
    ty: 0.56,
    ex: 0.52,
    ey: 0.86,
    lx: 0.54,
    ly: 0.86,
    align: 'center',
  },
  {
    id: 'exhaust-cooling',
    code: '06 / EXHAUST',
    title: 'Exhaust & Cooling',
    subtitle: `Thermal shielding & coolant lines (${SAMPLE_VALUE})`,
    subsystemId: 'powertrain',
    tx: 0.87,
    ty: 0.56,
    ex: 0.87,
    ey: 0.84,
    lx: 0.8,
    ly: 0.84,
    align: 'right',
  },
];

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: 'concours',
    code: 'PROGRAM // 01',
    name: 'Signature Annual Care',
    tagline: 'Thoughtful routine care to keep an extraordinary machine at its best.',
    duration: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    priceEstimate: '$***',
    highlights: [
      'Vehicle health & diagnostic review',
      'Engine oil, filters & routine fluids',
      'Brake & tire condition inspection',
      'Bodywork & finish assessment',
    ],
    deliverables: [
      'Sample vehicle condition report',
      'Example maintenance recommendations',
    ],
  },
  {
    id: 'track-overhaul',
    code: 'PROGRAM // 02',
    name: 'Track Preparation',
    tagline: 'A focused approach to the next drive, on and off the circuit.',
    duration: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    priceEstimate: '$***',
    featured: true,
    highlights: [
      'Suspension & wheel alignment review',
      'Brake system & high-temp fluid service',
      'Active aero & cooling checks',
      'Pre-drive mechanical assessment',
    ],
    deliverables: [
      'Sample setup & inspection sheet',
      'Example track preparation checklist',
    ],
  },
  {
    id: 'frame-off',
    code: 'PROGRAM // 03',
    name: 'Complete Restoration',
    tagline: 'A deeper look at every element, from the bodywork to the powertrain.',
    duration: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    priceEstimate: '$***',
    highlights: [
      'Bodywork & chassis assessment',
      'Engine & drivetrain review',
      'Electrical system inspection',
      'Interior & exterior restoration planning',
    ],
    deliverables: [
      'Sample photographic service journal',
      'Example restoration proposal',
    ],
  },
  {
    id: 'oil-powertrain',
    code: 'PROGRAM // 04',
    name: 'Engine Oil & Fluid Lab',
    tagline: 'Dedicated dry-sump lubrication, cooling, and transmission fluid care.',
    duration: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    priceEstimate: '$***',
    highlights: [
      'Dry-sump engine oil & filter service',
      'Gearbox & differential fluid exchange',
      'Coolant circuit pressure & purity check',
      'Sample oil analysis & residue review',
    ],
    deliverables: [
      'Sample fluid telemetry sheet',
      'Next-interval lubrication schedule',
    ],
  },
  {
    id: 'brakes-hubs',
    code: 'PROGRAM // 05',
    name: 'Brakes, Hubs & Tires',
    tagline: 'Precision attention for stopping power, center-lock hubs, and rubber.',
    duration: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    priceEstimate: '$***',
    highlights: [
      'Carbon-ceramic rotor wear & mass check',
      'Caliper seal & piston inspection',
      'Brake fluid flush & pedal calibration',
      'Center-lock hub & tire balance service',
    ],
    deliverables: [
      'Sample rotor & pad wear log',
      'Wheel torque verification sheet',
    ],
  },
  {
    id: 'vault-preservation',
    code: 'PROGRAM // 06',
    name: 'Climate Vault & Preservation',
    tagline: 'Long-term collector storage preparation and seasonal wake-up servicing.',
    duration: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    priceEstimate: '$***',
    highlights: [
      '12V & hybrid battery conditioning',
      'Fuel system stabilization & seal care',
      'Tire cradling & climate humidity control',
      'Pre-delivery wake-up road readiness check',
    ],
    deliverables: [
      'Sample storage readiness log',
      'Monthly preservation check summary',
    ],
  },
];

export const A_LA_CARTE_OPTIONS: AlaCarteOption[] = [
  {
    id: 'engine-oil-flush',
    category: 'FLUIDS',
    name: 'Engine Oil & Filter Service',
    summary: 'Dry-sump drain, filter cartridge swap, and oil condition sampling.',
    estimate: '$***',
  },
  {
    id: 'brake-bleed-pads',
    category: 'BRAKES',
    name: 'Brake Fluid Flush & Pad Check',
    summary: 'High-temp brake bleed, caliper inspection, and rotor assessment.',
    estimate: '$***',
  },
  {
    id: 'corner-alignment',
    category: 'CHASSIS',
    name: 'Wheel Alignment & Corner Balance',
    summary: 'Optical geometry calibration and suspension height verification.',
    estimate: '$***',
  },
  {
    id: 'cooling-service',
    category: 'THERMAL',
    name: 'Coolant & Hydraulic Flush',
    summary: 'Radiator bleed, nose-lift hydraulic check, and hose inspection.',
    estimate: '$***',
  },
  {
    id: 'carbon-detailing',
    category: 'BODYWORK',
    name: 'Carbon Weave & Clearcoat Care',
    summary: 'Panel gap inspection, gloss/matte correction, and film touch-up.',
    estimate: '$***',
  },
  {
    id: 'battery-diagnostics',
    category: 'ELECTRICAL',
    name: 'Battery & Telemetry Diagnostics',
    summary: 'Full ECU fault scan, module updates, and charging health review.',
    estimate: '$***',
  },
  {
    id: 'pre-purchase',
    category: 'ADVISORY',
    name: 'Pre-Purchase Inspection',
    summary: 'Comprehensive mechanical, bodywork, and history review before acquisition.',
    estimate: '$***',
  },
  {
    id: 'enclosed-transit',
    category: 'LOGISTICS',
    name: 'Enclosed Transporter Pickup',
    summary: 'Low-angle hydraulic loading and climate-sealed doorstep collection.',
    estimate: '$***',
  },
];

export const SUBSYSTEM_SPECS: SubsystemSpec[] = [
  {
    id: 'monocoque',
    code: '01 / STRUCTURE',
    name: 'Carbon & Bodywork',
    summary:
      'A closer look at the structural shell, carbon surfaces, and panel fitment. The fields below illustrate a typical inspection layout.',
    tolerance: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    equipment: SAMPLE_VALUE,
    checks: [
      { parameter: 'Structural integrity', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Panel & door alignment', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Mounting points & fasteners', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Surface finish & protection', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
    ],
  },
  {
    id: 'fluids',
    code: '02 / ENGINE OIL & FLUIDS',
    name: 'Engine Oil & Lubrication',
    summary:
      'An example overview of engine oil circuits, dry-sump tanks, and essential drivetrain fluids.',
    tolerance: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    equipment: SAMPLE_VALUE,
    checks: [
      { parameter: 'Engine oil & filter change', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Dry-sump tank & oil lines', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Transaxle & differential fluid', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Oil laboratory analysis', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
    ],
  },
  {
    id: 'braking',
    code: '03 / BRAKES',
    name: 'Brakes & Suspension',
    summary:
      'An example review of the components that connect the car to the road, including braking, wheel hubs, and suspension.',
    tolerance: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    equipment: SAMPLE_VALUE,
    checks: [
      { parameter: 'Brake disc condition', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Calipers & brake fluid', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Suspension & dampers', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Wheel alignment & balance', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
    ],
  },
  {
    id: 'powertrain',
    code: '04 / PROPULSION',
    name: 'Powertrain & Exhaust',
    summary:
      'An example overview of the engine, transmission, and exhaust system. Technical measurements are intentionally left as placeholders.',
    tolerance: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    equipment: SAMPLE_VALUE,
    checks: [
      { parameter: 'Engine compression & leak check', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Cooling & radiator circuit', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Clutch & transmission calibration', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Exhaust & heat shielding', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
    ],
  },
  {
    id: 'electrical',
    code: '05 / ELECTRONICS',
    name: 'Cockpit & Telemetry',
    summary:
      'An example inspection of onboard telemetry, cabin electronics, and low/high-voltage battery health.',
    tolerance: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    equipment: SAMPLE_VALUE,
    checks: [
      { parameter: 'ECU telemetry & fault scan', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Battery & charging health', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Wiring harness continuity', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Cockpit controls & displays', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
    ],
  },
  {
    id: 'aero',
    code: '06 / AERODYNAMICS',
    name: 'Aero & Ride Systems',
    summary:
      'An example inspection of aerodynamic surfaces and ride systems. Explore the layout without model-specific specifications.',
    tolerance: SAMPLE_VALUE,
    interval: SAMPLE_VALUE,
    equipment: SAMPLE_VALUE,
    checks: [
      { parameter: 'Rear wing movement', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Splitter & underbody', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Ride-height system', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
      { parameter: 'Cooling ducts & vents', standard: SAMPLE_VALUE, method: SAMPLE_VALUE },
    ],
  },
];

export const ATELIER_LOCATIONS = [
  {
    name: 'Atelier 01',
    city: SAMPLE_VALUE,
    country: SAMPLE_VALUE,
    bayCode: 'atelier-01',
    displayCode: 'LOCATION // 01',
    specialty: 'Collector Care & Detailing',
    bays: SAMPLE_VALUE,
    address: SAMPLE_VALUE,
  },
  {
    name: 'Atelier 02',
    city: SAMPLE_VALUE,
    country: SAMPLE_VALUE,
    bayCode: 'atelier-02',
    displayCode: 'LOCATION // 02',
    specialty: 'Restoration & Bodywork',
    bays: SAMPLE_VALUE,
    address: SAMPLE_VALUE,
  },
  {
    name: 'Atelier 03',
    city: SAMPLE_VALUE,
    country: SAMPLE_VALUE,
    bayCode: 'atelier-03',
    displayCode: 'LOCATION // 03',
    specialty: 'Track Preparation & Servicing',
    bays: SAMPLE_VALUE,
    address: SAMPLE_VALUE,
  },
];
