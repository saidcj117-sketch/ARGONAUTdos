export interface MarsHotspot {
  id: string;
  label: string;
  icon: string;
  x: number; // % position on Mars
  y: number;
  summary: string;
  data: { label: string; value: string }[];
  whyItMatters: string;
  suitConnection: string;
  stemCategory: string;
  stemTopic: string;
  question: string;
  learnMore: string;
}

export const marsHotspots: MarsHotspot[] = [
  {
    id: 'atmosphere',
    label: 'Atmosphere',
    icon: 'Cloud',
    x: 25,
    y: 30,
    summary:
      'Mars has a very thin atmosphere — roughly 0.6% of Earth sea-level pressure — composed mostly of carbon dioxide (95.3%), with traces of nitrogen and argon. It is not breathable and provides almost no pressure support.',
    data: [
      { label: 'Composition', value: '95.3% CO₂' },
      { label: 'Surface Pressure', value: '~610 Pa' },
      { label: 'Earth Comparison', value: '0.6% of Earth' },
    ],
    whyItMatters:
      'The astronaut cannot rely on the Martian atmosphere for breathable air or normal human pressure conditions. A suit must carry its own atmosphere.',
    suitConnection:
      'The Argonaut pressure garment maintains an internal atmosphere of breathable air at a pressure the human body can tolerate, completely isolated from the Martian environment.',
    stemCategory: 'Physics',
    stemTopic: 'Pressure and Gases',
    question:
      'If Mars atmospheric pressure is only 0.6% of Earth\'s, why would human blood begin to boil without a pressurized suit?',
    learnMore:
      'At very low external pressure, the boiling point of liquids drops below body temperature. This is called the Armstrong limit. A pressurized suit prevents fluids in the body from vaporizing.',
  },
  {
    id: 'pressure',
    label: 'Pressure',
    icon: 'Gauge',
    x: 68,
    y: 22,
    summary:
      'Atmospheric pressure on Mars is so low that it is near the triple point of water — where water can exist as solid, liquid, and gas simultaneously. Human bodies require a much higher pressure to function.',
    data: [
      { label: 'Mars Surface', value: '~610 Pa' },
      { label: 'Earth Sea Level', value: '101,325 Pa' },
      { label: 'Suit Internal', value: '~30,000 Pa (sim)' },
    ],
    whyItMatters:
      'Without sufficient external pressure, the human body cannot survive — gases dissolved in blood form bubbles, and body fluids can vaporize.',
    suitConnection:
      'The suit\'s pressure system must maintain a stable internal pressure continuously. Too low is fatal; too high makes the suit rigid and hard to move in — a core engineering trade-off.',
    stemCategory: 'Physics',
    stemTopic: 'Fluid Dynamics & Pressure',
    question:
      'Why is higher suit pressure not always better? What trade-off does a pressure garment face?',
    learnMore:
      'Higher internal pressure makes the suit balloon-like and stiff, exhausting the wearer. Engineers balance pressure against mobility — the lower the pressure, the easier to move, but the harder to breathe safely.',
  },
  {
    id: 'temperature',
    label: 'Temperature',
    icon: 'Thermometer',
    x: 50,
    y: 50,
    summary:
      'Mars is extremely cold. Average surface temperature is about -60°C, with extremes ranging from -140°C at the winter poles to +20°C near the equator at midday. Temperature swings of 100°C in a single day are common.',
    data: [
      { label: 'Average', value: '-60°C' },
      { label: 'Min', value: '-140°C' },
      { label: 'Max', value: '+20°C' },
    ],
    whyItMatters:
      'The astronaut faces both extreme cold and rapid thermal swings. The body cannot regulate temperature in a near-vacuum — heat is lost very slowly by conduction but gained rapidly from solar radiation.',
    suitConnection:
      'The suit must insulate against extreme cold while also rejecting excess body heat, since there is no air outside to carry heat away by convection. The cooling system becomes essential.',
    stemCategory: 'Physics',
    stemTopic: 'Heat Transfer',
    question:
      'If Mars is so cold, why does a spacesuit need a cooling system rather than just a heater?',
    learnMore:
      'In near-vacuum there is almost no air to convect heat away. Body heat and solar radiation get trapped inside the suit. Without active cooling, the astronaut would overheat even in a freezing environment.',
  },
  {
    id: 'radiation',
    label: 'Radiation',
    icon: 'Radiation',
    x: 80,
    y: 55,
    summary:
      'Mars has no global magnetic field and only a thin atmosphere, so solar particle events and galactic cosmic rays reach the surface largely unfiltered. Radiation exposure is one of the most serious long-duration risks.',
    data: [
      { label: 'Daily Dose', value: '~0.7 mSv' },
      { label: 'Earth Surface', value: '~0.01 mSv/day' },
      { label: 'Atmosphere Shield', value: 'Minimal' },
    ],
    whyItMatters:
      'High radiation increases the risk of cellular damage over time. An astronaut on a long surface mission receives a significant cumulative dose.',
    suitConnection:
      'The suit\'s environmental protection layer provides limited shielding against solar particle events. Mission duration and solar activity must be balanced — shielding adds mass, so coverage is a trade-off.',
    stemCategory: 'Physics',
    stemTopic: 'Radiation & Particle Physics',
    question:
      'Why is shielding against cosmic rays much harder than shielding against solar particles?',
    learnMore:
      'Solar particles are mostly protons that can be blocked by modest material. Galactic cosmic rays are high-energy nuclei that are far harder to stop — thick shielding can even create secondary radiation showers.',
  },
  {
    id: 'dust',
    label: 'Dust',
    icon: 'Wind',
    x: 35,
    y: 72,
    summary:
      'Mars surface dust is extremely fine (smaller than 10 micrometers), electrostatically charged, and chemically reactive. Global dust storms can engulf the entire planet for weeks or months, blocking sunlight.',
    data: [
      { label: 'Particle Size', value: '< 10 μm' },
      { label: 'Charge', value: 'Electrostatic' },
      { label: 'Storm Duration', value: 'Weeks–months' },
    ],
    whyItMatters:
      'Fine dust infiltrates seals and mechanisms, degrades solar panels, abrades surfaces, and is toxic if inhaled. Dust storms reduce visibility and available solar energy.',
    suitConnection:
      'The suit\'s seals, visor coatings, and dust protection systems must keep abrasive dust out of joints, life support intakes, and the helmet. Dust on Mars is one of the most underestimated engineering challenges.',
    stemCategory: 'Materials Science',
    stemTopic: 'Protective Materials & Filtration',
    question:
      'Why does electrostatic dust behave differently than normal Earth dust when it contacts a suit?',
    learnMore:
      'Charged dust particles cling to surfaces electrostatically rather than settling by gravity. They resist normal brushing and can work their way past imperfect seals over long missions.',
  },
  {
    id: 'water',
    label: 'Water',
    icon: 'Droplets',
    x: 20,
    y: 58,
    summary:
      'Water exists on Mars mostly as ice in the polar caps and subsurface regolith. Liquid water is unstable at the surface due to low pressure. Water is one of the most valuable resources for any mission.',
    data: [
      { label: 'Polar Caps', value: 'Water ice + dry ice' },
      { label: 'Subsurface', value: 'Permafrost layers' },
      { label: 'Surface Liquid', value: 'Unstable' },
    ],
    whyItMatters:
      'Every gram of water carried from Earth is enormously expensive. Finding, melting, and purifying local water is essential for long-duration missions.',
    suitConnection:
      'The suit\'s life support system can recover and recycle water from sweat, breath moisture, and urine. Efficient water recycling directly reduces mission mass and cost.',
    stemCategory: 'Chemistry',
    stemTopic: 'Filtration & Resource Cycles',
    question:
      'Why is water recycling more valuable on Mars than simply carrying more water from Earth?',
    learnMore:
      'Launch mass is the single most expensive part of spaceflight. Each kilogram saved from the payload dramatically reduces fuel and cost — so recycling closed-loop systems are preferred over carrying reserves.',
  },
  {
    id: 'gravity',
    label: 'Gravity',
    icon: 'ArrowDownToLine',
    x: 60,
    y: 78,
    summary:
      'Mars gravity is about 38% of Earth\'s. An astronaut weighing 80 kg on Earth would weigh about 30 kg on Mars. This affects walking, carrying loads, tool use, and long-term physiology.',
    data: [
      { label: 'Mars Gravity', value: '3.71 m/s²' },
      { label: 'Earth Gravity', value: '9.81 m/s²' },
      { label: 'Ratio', value: '0.38 g' },
    ],
    whyItMatters:
      'Lower gravity reduces the energy cost of movement but also causes bone density and muscle loss over time. It also changes how tools and equipment behave.',
    suitConnection:
      'The suit can be heavier on Mars than on Earth without exhausting the astronaut. However, balance and inertia are different — the suit must account for low-gravity kinematics, not just weight.',
    stemCategory: 'Physics',
    stemTopic: 'Mechanics & Dynamics',
    question:
      'If you weigh less on Mars, does a heavy suit automatically become easier to work in? Why or why not?',
    learnMore:
      'Weight decreases, but inertia (mass) does not. Starting, stopping, and changing direction still require the same force. A heavy suit is still tiring to move even when it feels light.',
  },
  {
    id: 'solar',
    label: 'Solar Environment',
    icon: 'Sun',
    x: 85,
    y: 38,
    summary:
      'Mars is farther from the Sun than Earth (about 1.52 AU), so sunlight is weaker — roughly 43% of Earth\'s intensity. Solar panels produce less power, and dust storms can reduce output further.',
    data: [
      { label: 'Solar Flux', value: '~590 W/m²' },
      { label: 'Earth Flux', value: '~1361 W/m²' },
      { label: 'Day Length', value: '24h 39m (sol)' },
    ],
    whyItMatters:
      'Solar power is less reliable on Mars, especially during dust storms. Energy budgeting is one of the most critical mission planning decisions.',
    suitConnection:
      'The suit must store enough battery energy for the entire EVA. If a dust storm reduces solar recharge, the suit must either conserve power or carry reserves — a central trade-off in the mission simulation.',
    stemCategory: 'Physics',
    stemTopic: 'Energy & Electricity',
    question:
      'Why is a dust storm so damaging to a solar-powered Mars mission even if the storm is not very strong?',
    learnMore:
      'Fine atmospheric dust scatters and blocks sunlight. Even a mild storm can cut solar panel output by more than 80%, which can cascade into power loss across every life-support system.',
  },
];
