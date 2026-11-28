export interface SuitComponent {
  id: string;
  name: string;
  icon: string;
  whatItDoes: string;
  whyNecessary: string;
  principle: string;
  designNotes: string;
  stemCategory: string;
  stemTopic: string;
}

export interface SuitSystem {
  id: string;
  label: string;
  icon: string;
  x: number; // % position on suit diagram
  y: number;
  description: string;
  stemCategory: string;
  stemTopic: string;
  components: SuitComponent[];
}

export const suitSystems: SuitSystem[] = [
  {
    id: 'helmet',
    label: 'Helmet',
    icon: 'Shield',
    x: 50,
    y: 12,
    description:
      'The helmet is the astronaut\'s window to Mars. It combines optical clarity, impact resistance, radiation filtering, and an information display into one pressure-tight assembly.',
    stemCategory: 'Optics',
    stemTopic: 'Light Transmission & Display Tech',
    components: [
      {
        id: 'visor',
        name: 'Optical Visor',
        icon: 'Eye',
        whatItDoes:
          'A multi-layer transparent shell that provides a wide field of view while filtering harmful UV and reducing glare from the Martian surface.',
        whyNecessary:
          'The astronaut must see clearly in bright, dust-scattered sunlight while the eyes are protected from radiation that the thin atmosphere does not block.',
        principle:
          'Optical materials selectively absorb or reflect specific wavelengths. A gold-tinted visor reflects infrared and reduces glare; UV-filtering layers block high-energy photons.',
        designNotes:
          'There is a trade-off between light transmission and protection — darker visors protect better but reduce visibility in low light. A deployable outer sun visor can be raised or lowered as needed.',
        stemCategory: 'Optics',
        stemTopic: 'Light Transmission',
      },
      {
        id: 'hud',
        name: 'HUD',
        icon: 'Monitor',
        whatItDoes:
          'A heads-up display projects suit telemetry — pressure, oxygen, temperature, power — directly into the astronaut\'s field of view without requiring them to look down.',
        whyNecessary:
          'During surface operations the astronaut cannot easily check instruments by hand. Critical information must always be visible.',
        principle:
          'A semi-reflective optical combiner merges projected light with the real-world view, so the astronaut sees both simultaneously. This is a practical application of optical overlay and human factors engineering.',
        designNotes:
          'The HUD must remain readable in both bright sunlight and shadow. Too much information can overwhelm the user; the display must prioritize the most vital readings.',
        stemCategory: 'Optics',
        stemTopic: 'Digital Display Technology',
      },
      {
        id: 'sealing',
        name: 'Helmet Sealing',
        icon: 'Lock',
        whatItDoes:
          'A pressure-tight ring and locking mechanism connects the helmet to the suit body, preventing any loss of internal atmosphere.',
        whyNecessary:
          'Even a tiny leak at the neck ring would vent the suit\'s breathable atmosphere into the Martian near-vacuum within seconds.',
        principle:
          'Elastomeric O-rings under compression create a seal that deforms to fill microscopic gaps. The pressure difference across the seal actually helps press it tighter closed.',
        designNotes:
          'The seal must work despite dust contamination and repeated locking cycles. Redundant seals provide backup — a single seal failure must not be fatal.',
        stemCategory: 'Engineering',
        stemTopic: 'Systems Integration',
      },
      {
        id: 'uv-protection',
        name: 'UV Protection',
        icon: 'SunMedium',
        whatItDoes:
          'Embedded UV-absorbing layers in the visor block ultraviolet radiation that would otherwise damage the eyes and degrade suit materials.',
        whyNecessary:
          'Mars\'s thin atmosphere filters out almost no UV. Prolonged UV exposure can cause eye injury and embrittle the visor itself over time.',
        principle:
          'Certain polymers and coatings absorb UV photons and re-emit the energy as harmless low-grade heat, preventing the high-energy light from reaching the eye or the visor substrate.',
        designNotes:
          'UV protection must be durable across the full mission. Some coatings degrade with dust abrasion, so the visor is designed as a replaceable layered assembly.',
        stemCategory: 'Optics',
        stemTopic: 'UV Filtering',
      },
      {
        id: 'dust-protection',
        name: 'Dust Protection',
        icon: 'Wind',
        whatItDoes:
          'An outer visor cover and sealing gaskets prevent fine Martian dust from reaching the optical surfaces, moving seals, and breathing fittings.',
        whyNecessary:
          'Electrostatic Martian dust clings to surfaces and works into mechanisms, degrading visibility and damaging seals over a long mission.',
        principle:
          'Physical barriers plus positive-pressure gaps keep dust away from critical surfaces. The cover can be shed or cleaned while the inner visor remains protected.',
        designNotes:
          'Dust protection is a layering strategy — no single barrier is perfect, so multiple redundant defences are combined, each covering the gaps of the others.',
        stemCategory: 'Materials Science',
        stemTopic: 'Protective Materials',
      },
    ],
  },
  {
    id: 'pressure',
    label: 'Pressure System',
    icon: 'Gauge',
    x: 50,
    y: 38,
    description:
      'The pressure system maintains a breathable internal atmosphere inside the suit, isolated from the near-vacuum of Mars. It is the most fundamental life-support function.',
    stemCategory: 'Physics',
    stemTopic: 'Pressure & Gases',
    components: [
      {
        id: 'bladder',
        name: 'Pressure Bladder',
        icon: 'Layers',
        whatItDoes:
          'An airtight inner layer that holds the suit\'s breathable atmosphere at a controlled pressure, independent of the outside environment.',
        whyNecessary:
          'Without internal pressure the human body cannot survive — blood gases destabilize and body fluids can vaporize in the low-pressure Martian atmosphere.',
        principle:
          'A flexible elastomer membrane contains the gas. The gas exerts pressure equally in all directions (Boyle\'s law), holding the bladder inflated against the suit\'s restraint layer.',
        designNotes:
          'Higher pressure is safer for breathing but makes the suit stiff and hard to bend. Lower pressure is easier to move in but requires pre-breathing pure oxygen to avoid decompression sickness.',
        stemCategory: 'Physics',
        stemTopic: 'Gas Pressure',
      },
      {
        id: 'restraint',
        name: 'Restraint Layer',
        icon: 'Grid3x3',
        whatItDoes:
          'A structural fabric layer that stops the bladder from ballooning outward under pressure, keeping the suit shaped like a human body.',
        whyNecessary:
          'Without restraint, internal pressure would inflate the suit into a rigid sphere — the astronaut could not bend any joint.',
        principle:
          'High-tensile woven fabrics (like Kevlar-style materials) carry the pressure load in tension, constraining the bladder to the suit\'s anthropomorphic shape.',
        designNotes:
          'The restraint layer is the main structural component of the suit. Its patterning directly determines how easily each joint can flex under pressure.',
        stemCategory: 'Engineering',
        stemTopic: 'Structural Design',
      },
      {
        id: 'regulator',
        name: 'Pressure Regulator',
        icon: 'SlidersHorizontal',
        whatItDoes:
          'Continuously monitors and adjusts internal suit pressure, venting excess and adding gas when pressure drops.',
        whyNecessary:
          'Pressure must stay in a narrow safe band. Too high stresses seals and exhausts the wearer; too low is immediately dangerous.',
        principle:
          'A mechanical feedback valve opens or closes based on the pressure difference across a diaphragm — a classic control loop with no need for electronics, though electronic sensors overlay telemetry.',
        designNotes:
          'Regulators are designed to fail safe — a failure should vent rather than over-pressurize, since over-pressure can rupture the suit.',
        stemCategory: 'Physics',
        stemTopic: 'Fluid Dynamics',
      },
    ],
  },
  {
    id: 'plss',
    label: 'PLSS / Life Support',
    icon: 'Package',
    x: 68,
    y: 55,
    description:
      'The Portable Life Support System (PLSS) is the suit\'s backpack — a self-contained module providing oxygen, cooling, CO₂ removal, and power for the duration of the surface activity.',
    stemCategory: 'Engineering',
    stemTopic: 'Systems Integration',
    components: [
      {
        id: 'oxygen-tank',
        name: 'Oxygen Supply',
        icon: 'Wind',
        whatItDoes:
          'Stores compressed oxygen and feeds it into the suit to replace what the astronaut breathes, maintaining a stable breathable atmosphere.',
        whyNecessary:
          'The astronaut consumes oxygen continuously. There is no breathable oxygen in the Martian atmosphere, so all of it must be carried or generated.',
        principle:
          'Compressed gas storage follows PV = nRT. The amount of breathable time is determined by tank volume, pressure, and the astronaut\'s metabolic rate.',
        designNotes:
          'Oxygen capacity directly limits EVA duration. The system also recovers exhaled oxygen where possible and vents inert nitrogen buildup.',
        stemCategory: 'Chemistry',
        stemTopic: 'Gas Storage & Stoichiometry',
      },
      {
        id: 'cooling-loop',
        name: 'Cooling Loop',
        icon: 'Snowflake',
        whatItDoes:
          'Circulates chilled water through a garment worn against the skin, carrying excess body heat to a sublimator that rejects it into space.',
        whyNecessary:
          'In a near-vacuum there is no air to convect heat away. Without active cooling, body heat and solar gain would build up dangerously inside the suit.',
        principle:
          'Water has a very high specific heat capacity, so it is an excellent heat-transfer fluid. Heat carried to the sublimator is discarded by phase change — ice sublimates directly to vapour, carrying the energy away.',
        designNotes:
          'Cooling is one of the largest power and water consumers in the suit. Over-cooling wastes water; under-cooling is dangerous. The loop must track metabolic heat in real time.',
        stemCategory: 'Physics',
        stemTopic: 'Heat Transfer',
      },
      {
        id: 'fan-circulation',
        name: 'Ventilation Fan',
        icon: 'Fan',
        whatItDoes:
          'Continuously circulates atmosphere inside the suit so oxygen reaches the astronaut and CO₂ is swept away to the removal system.',
        whyNecessary:
          'Without airflow, exhaled CO₂ would pool around the face and displace oxygen even if the overall tank supply were fine.',
        principle:
          'Forced convection moves gas through the suit volume. The fan is one of the most critical single-point-of-failure components — if it stops, breathing becomes dangerous within minutes.',
        designNotes:
          'The fan runs continuously for the entire EVA and is a major battery consumer. Redundant fans are standard because circulation failure is so dangerous.',
        stemCategory: 'Fluid Dynamics',
        stemTopic: 'Forced Convection',
      },
    ],
  },
  {
    id: 'co2',
    label: 'CO₂ Removal',
    icon: 'Filter',
    x: 32,
    y: 55,
    description:
      'Carbon dioxide exhaled by the astronaut must be continuously scrubbed from the suit atmosphere. Even modest CO₂ buildup is dangerous; the removal system is essential to breathable air.',
    stemCategory: 'Chemistry',
    stemTopic: 'Chemical Processes & Filtration',
    components: [
      {
        id: 'sorbent',
        name: 'CO₂ Sorbent Bed',
        icon: 'Layers',
        whatItDoes:
          'A consumable chemical cartridge that reacts with carbon dioxide in the circulating atmosphere and removes it from the suit air.',
        whyNecessary:
          'The astronaut produces CO₂ continuously. If it is not removed, CO₂ concentration rises and breathing becomes impossible even with oxygen present.',
        principle:
          'Materials such as lithium hydroxide or amine compounds react with CO₂ in a chemical reaction that binds the gas into a solid or liquid product, removing it from the atmosphere.',
        designNotes:
          'Sorbent capacity directly limits EVA duration. Higher-capacity scrubbers are heavier and bulkier — a direct mass-vs-duration trade-off.',
        stemCategory: 'Chemistry',
        stemTopic: 'Chemical Reactions',
      },
      {
        id: 'regenerable',
        name: 'Regenerable Scrubber',
        icon: 'RefreshCw',
        whatItDoes:
          'A regenerable CO₂ removal system that can be reset between EVAs by exposing the sorbent to vacuum or heat, rather than being thrown away.',
        whyNecessary:
          'For long missions, disposable cartridges are too heavy. A regenerable system dramatically reduces resupply mass.',
        principle:
          'Some sorbents release captured CO₂ when heated or exposed to vacuum — the same chemical reaction run in reverse, driven by an energy input.',
        designNotes:
          'Regenerable systems cost more energy and are more complex, but they reduce mass over a long mission — a classic engineering trade-off between power and mass.',
        stemCategory: 'Chemistry',
        stemTopic: 'Reversible Reactions',
      },
    ],
  },
  {
    id: 'cooling',
    label: 'Cooling',
    icon: 'Snowflake',
    x: 50,
    y: 58,
    description:
      'The cooling system removes excess heat from the astronaut\'s body and from suit electronics, then rejects it into the Martian environment. Without it, the suit becomes an oven.',
    stemCategory: 'Physics',
    stemTopic: 'Heat Transfer',
    components: [
      {
        id: 'lcv',
        name: 'Liquid Cooling Garment',
        icon: 'Shirt',
        whatItDoes:
          'A close-fitting garment with a network of fine tubes that carries chilled water across the skin to absorb body heat directly.',
        whyNecessary:
          'Direct skin contact cooling is far more efficient than trying to cool the air inside the suit, and it gives precise control over thermal comfort.',
        principle:
          'Water has an exceptionally high specific heat capacity, so a small mass of water can carry a large amount of heat. Contact conduction moves heat from skin to water efficiently.',
        designNotes:
          'The cooling rate must match the astronaut\'s activity level. Too much cooling causes shivering; too little causes heat stress. Flow rate is actively adjusted.',
        stemCategory: 'Physics',
        stemTopic: 'Specific Heat Capacity',
      },
      {
        id: 'sublimator',
        name: 'Sublimator',
        icon: 'Droplets',
        whatItDoes:
          'Rejects heat from the cooling loop into the Martian vacuum by allowing a controlled amount of water ice to sublimate (turn directly from solid to vapour).',
        whyNecessary:
          'There is no air on Mars to carry heat away by convection. Phase change — sublimation — is the most mass-efficient way to dump heat in a vacuum.',
        principle:
          'Sublimation is a phase change that absorbs a large amount of latent heat. The energy required to turn ice into vapour is drawn from the cooling loop, carrying heat away from the suit.',
        designNotes:
          'The sublimator consumes water — a precious resource. Higher cooling demand means more water consumed, tying cooling directly to mission resource budgeting.',
        stemCategory: 'Physics',
        stemTopic: 'Phase Change & Latent Heat',
      },
    ],
  },
  {
    id: 'power',
    label: 'Power',
    icon: 'BatteryCharging',
    x: 50,
    y: 78,
    description:
      'The power system stores and distributes electrical energy to every active suit system — fans, pumps, sensors, communications, and the HUD. It sets the hard limit on EVA duration.',
    stemCategory: 'Physics',
    stemTopic: 'Energy & Electricity',
    components: [
      {
        id: 'battery',
        name: 'Battery Pack',
        icon: 'BatteryFull',
        whatItDoes:
          'Stores all the electrical energy the suit will need for the entire surface activity and distributes it to each subsystem.',
        whyNecessary:
          'Every active system — ventilation, cooling pump, sensors, communications, HUD — runs on electricity. A dead battery ends the EVA immediately.',
        principle:
          'Batteries store chemical energy and convert it to electrical energy via redox reactions. Energy density (Wh/kg) determines how much runtime a given battery mass can provide.',
        designNotes:
          'Battery capacity is the hard ceiling on EVA duration. Higher demand from cooling or CO₂ scrubbing drains it faster — the central trade-off in the mission simulation.',
        stemCategory: 'Chemistry',
        stemTopic: 'Electrochemistry',
      },
      {
        id: 'distribution',
        name: 'Power Distribution',
        icon: 'Zap',
        whatItDoes:
          'Manages how much power each subsystem receives, prioritising critical life-support systems when total demand exceeds available supply.',
        whyNecessary:
          'If every system drew maximum power simultaneously, the battery would be exhausted prematurely. The distribution system ensures the most critical systems stay running longest.',
        principle:
          'Power management is an optimisation problem — allocate a finite energy budget across competing consumers to keep the astronaut alive for as long as possible.',
        designNotes:
          'In the simulation, the user decides how to split available energy between cooling, CO₂ removal, and protection — these choices directly determine the mission outcome.',
        stemCategory: 'Engineering',
        stemTopic: 'Optimisation',
      },
    ],
  },
  {
    id: 'materials',
    label: 'Materials',
    icon: 'Layers',
    x: 28,
    y: 40,
    description:
      'The suit is built from many layered materials, each chosen for a specific job: pressure retention, structural load, thermal insulation, abrasion resistance, and optical clarity.',
    stemCategory: 'Materials Science',
    stemTopic: 'Polymers & Composites',
    components: [
      {
        id: 'outer-layer',
        name: 'Outer Thermal Layer',
        icon: 'Shield',
        whatItDoes:
          'The outermost suit layer — a multi-layer thermal and abrasion-resistant fabric that reflects solar heat and resists dust wear.',
        whyNecessary:
          'The outer layer is the suit\'s first defence against the Martian environment: abrasion, thermal extremes, and solar radiation.',
        principle:
          'Multi-layer insulation uses alternating reflective and insulating layers to dramatically reduce radiative heat transfer. The outer surface reflects sunlight while trapping body heat inside.',
        designNotes:
          'Material choice trades durability against mass. A harder outer shell resists dust longer but adds weight — a central materials-science trade-off.',
        stemCategory: 'Materials Science',
        stemTopic: 'Thermal Materials',
      },
      {
        id: 'bladder-material',
        name: 'Pressure Bladder Material',
        icon: 'Layers',
        whatItDoes:
          'The gas-tight polymer layer that actually holds the breathable atmosphere inside the suit.',
        whyNecessary:
          'Without an impermeable bladder, the stored oxygen would diffuse out through the fabric layers and the suit would lose pressure.',
        principle:
          'Certain polymers have extremely low gas permeability — they block the diffusion of oxygen and nitrogen molecules through the material at the molecular level.',
        designNotes:
          'The bladder must remain flexible at Mars temperatures (-60°C and below) without cracking — a demanding materials requirement that rules out many common polymers.',
        stemCategory: 'Materials Science',
        stemTopic: 'Polymers',
      },
    ],
  },
  {
    id: 'env-protection',
    label: 'Environmental Protection',
    icon: 'ShieldCheck',
    x: 72,
    y: 40,
    description:
      'Environmental protection is the suit\'s defence against radiation, dust, thermal extremes, and abrasion as a whole. It is a layered strategy rather than a single shield.',
    stemCategory: 'Materials Science',
    stemTopic: 'Protective Materials',
    components: [
      {
        id: 'radiation-shield',
        name: 'Radiation Shielding',
        icon: 'Radiation',
        whatItDoes:
          'Material layers in the suit that reduce the astronaut\'s radiation exposure from solar particles and some cosmic rays during the surface mission.',
        whyNecessary:
          'Mars has no magnetic field and almost no atmospheric shielding, so surface radiation is a major long-duration risk.',
        principle:
          'High-density materials absorb charged particles. Hydrogen-rich materials are particularly effective against cosmic rays. Shielding is a balance between protection and added mass.',
        designNotes:
          'Full cosmic-ray shielding would make the suit far too heavy. Designers prioritise short-duration exposure management and mission timing over complete shielding.',
        stemCategory: 'Physics',
        stemTopic: 'Radiation Shielding',
      },
      {
        id: 'thermal-insulation',
        name: 'Thermal Insulation',
        icon: 'Thermometer',
        whatItDoes:
          'Insulating layers minimise heat loss to the -60°C environment while also slowing solar heat gain.',
        whyNecessary:
          'Mars thermal swings of 100°C would otherwise be transferred directly to the astronaut\'s body within minutes.',
        principle:
          'Insulation traps thin layers of gas (or vacuum gaps) that resist conductive and convective heat transfer. Multi-layer insulation reflects radiative heat as well.',
        designNotes:
          'Strong insulation keeps heat in — but it also traps body heat, making the active cooling system essential. Insulation and cooling must be designed together.',
        stemCategory: 'Physics',
        stemTopic: 'Heat Transfer',
      },
    ],
  },
  {
    id: 'safety',
    label: 'Safety',
    icon: 'ShieldAlert',
    x: 50,
    y: 92,
    description:
      'Safety systems monitor the suit\'s vital signs and provide redundancy and abort options. They are the last line of defence if any single system fails.',
    stemCategory: 'Engineering',
    stemTopic: 'Failure Analysis',
    components: [
      {
        id: 'redundancy',
        name: 'Redundancy',
        icon: 'Copy',
        whatItDoes:
          'Critical systems — fans, regulators, oxygen feeds — are duplicated so that if one fails the backup takes over without interrupting life support.',
        whyNecessary:
          'A single failure of the ventilation fan or pressure regulator would be fatal within minutes. Redundancy is the only way to make a suit acceptably safe.',
        principle:
          'Reliability engineering: the probability of two independent failures simultaneously is far lower than either one alone. Redundancy multiplies safety margins.',
        designNotes:
          'Redundancy adds mass and complexity. Designers must decide which systems are critical enough to duplicate — and which can be allowed to fail safely.',
        stemCategory: 'Engineering',
        stemTopic: 'Reliability',
      },
      {
        id: 'abort',
        name: 'Abort Protocol',
        icon: 'Siren',
        whatItDoes:
          'A pre-planned emergency sequence that returns the astronaut to the habitat at maximum speed if any critical system fails or resources drop below safe thresholds.',
        whyNecessary:
          'If cooling fails or CO₂ rises beyond control, the only safe option is to end the EVA and return to a pressurized habitat.',
        principle:
          'Mission rules define hard safety thresholds — "go/no-go" criteria — that trigger automatic abort. These rules are set before the mission, not improvised in the moment.',
        designNotes:
          'The abort must account for the time needed to return. A suit configured for very long EVAs may not have enough reserve to survive the trip home if something goes wrong late in the mission.',
        stemCategory: 'Engineering',
        stemTopic: 'Failure Analysis',
      },
    ],
  },
];
