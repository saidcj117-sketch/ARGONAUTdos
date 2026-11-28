import { Component, Suspense, useEffect, useRef, useState, useMemo, type ReactNode } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { OrbitControls, useGLTF, useProgress } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';

export type SuitPartId =
  | 'helmet'
  | 'visor'
  | 'torso'
  | 'rearEntry'
  | 'leftArm'
  | 'rightArm'
  | 'plss'
  | 'leftLeg'
  | 'rightLeg'
  | 'boots';

export interface SuitPartInfo {
  id: SuitPartId;
  name: string;
  whatIsIt: string;
  whatDoesItDo: string;
  marsProblem: string;
  concept: string;
  failureRisk: string;
  stemCategory: string;
}

export const suitPartInfo: SuitPartInfo[] = [
  {
    id: 'helmet',
    name: 'Helmet',
    whatIsIt: 'A pressurized shell that protects the astronaut\'s head and houses the visor and display systems.',
    whatDoesItDo: 'Maintains atmospheric pressure around the head while providing impact protection and a clear field of view.',
    marsProblem: 'Mars\' near-vacuum atmosphere and high radiation require complete head enclosure with optical clarity.',
    concept: 'Pressure vessel design — the helmet is a spherical shell that distributes internal pressure evenly.',
    failureRisk: 'A visor crack or seal failure would vent the suit atmosphere within seconds.',
    stemCategory: 'Engineering — Pressure Vessels',
  },
  {
    id: 'visor',
    name: 'Visor',
    whatIsIt: 'A transparent multi-layer optical component forming the front of the helmet.',
    whatDoesItDo: 'Protects the eyes and face while allowing clear visibility of the Martian surface.',
    marsProblem: 'UV radiation, solar glare, fine electrostatic dust, and extreme temperature cycling attack optical surfaces.',
    concept: 'Selective optical filtering — silver nanowire and graphene layers block UV and reduce glare while transmitting visible light.',
    failureRisk: 'Visor degradation from dust abrasion or UV embrittlement could reduce visibility to dangerous levels.',
    stemCategory: 'Optics — Light Transmission',
  },
  {
    id: 'torso',
    name: 'Torso',
    whatIsIt: 'The main body section of the pressure garment, connecting helmet, arms, legs, and life support.',
    whatDoesItDo: 'Provides the pressurized volume for the astronaut\'s torso and houses the chest control panel and connection ports.',
    marsProblem: 'The torso must maintain pressure while allowing the astronaut to bend, reach, and operate tools.',
    concept: 'Multi-layer pressure garment — an inner gas bladder, structural restraint layer, and outer protective shell work together.',
    failureRisk: 'A breach in the torso bladder would rapidly depressurize the suit.',
    stemCategory: 'Materials Science — Layered Composites',
  },
  {
    id: 'rearEntry',
    name: 'Rear Entry System',
    whatIsIt: 'A hatch and sealing mechanism on the back of the suit that allows the astronaut to enter and exit through the rear.',
    whatDoesItDo: 'Provides a pressure-tight door that the astronaut steps through into the suit, then seals behind them.',
    marsProblem: 'A rear entry system must seal perfectly against near-vacuum while being operable even with gloved hands.',
    concept: 'Compression seals — elastomeric gaskets under pressure deform to fill gaps, and the pressure difference helps keep the seal closed.',
    failureRisk: 'An incomplete rear entry seal would be a catastrophic pressure leak.',
    stemCategory: 'Engineering — Sealing Systems',
  },
  {
    id: 'leftArm',
    name: 'Left Arm',
    whatIsIt: 'The articulated pressure garment section covering the astronaut\'s left arm from shoulder to wrist.',
    whatDoesItDo: 'Allows the astronaut to reach, grip, and manipulate tools while maintaining suit pressure.',
    marsProblem: 'Every joint must remain pressure-tight through thousands of bending cycles in a dusty, abrasive environment.',
    concept: 'Constant-volume joints — specially patterned fabric sections that maintain internal volume as they bend, reducing effort.',
    failureRisk: 'A joint failure or fabric tear would vent atmosphere. Joint stiffness from pressure makes fine motor tasks difficult.',
    stemCategory: 'Engineering — Mechanism Design',
  },
  {
    id: 'rightArm',
    name: 'Right Arm',
    whatIsIt: 'The articulated pressure garment section covering the astronaut\'s right arm from shoulder to wrist.',
    whatDoesItDo: 'Provides full arm mobility for tool operation, sample handling, and suit control panel access.',
    marsProblem: 'The dominant arm must support precise manipulation while pressurized — a demanding biomechanics challenge.',
    concept: 'Restraint layer patterning — the way fabric is cut and assembled determines how easily each joint flexes under pressure.',
    failureRisk: 'Joint wear from repeated cycling could lead to slow leaks or restricted mobility.',
    stemCategory: 'Engineering — Biomechanics',
  },
  {
    id: 'plss',
    name: 'PLSS / Life Support Backpack',
    whatIsIt: 'The Portable Life Support System — a self-contained backpack providing oxygen, CO₂ removal, cooling, and power.',
    whatDoesItDo: 'Sustains the astronaut for the entire surface activity by supplying oxygen, scrubbing CO₂, rejecting heat, and powering all systems.',
    marsProblem: 'Mars has no breathable atmosphere, no liquid water for cooling, and no infrastructure — the PLSS must carry or recycle everything.',
    concept: 'Closed-loop life support — Rapid Cycle Amines (RCA) for regenerable CO₂ removal, solid-state batteries with aerogel shielding for power.',
    failureRisk: 'A PLSS failure of any major subsystem (oxygen, CO₂, cooling, or power) is immediately life-threatening.',
    stemCategory: 'Chemistry — Life Support Systems',
  },
  {
    id: 'leftLeg',
    name: 'Left Leg',
    whatIsIt: 'The pressure garment section covering the astronaut\'s left leg from hip to ankle.',
    whatDoesItDo: 'Enables walking, climbing, and kneeling on the Martian surface while maintaining suit pressure.',
    marsProblem: 'Martian gravity (38% of Earth\'s) changes gait dynamics, and the suit must handle dust abrasion at every contact point.',
    concept: 'Constant-volume joints at hip and knee, with an outer layer resistant to abrasion from Martian regolith.',
    failureRisk: 'A leg joint failure could restrict mobility to the point where the astronaut cannot return to the habitat.',
    stemCategory: 'Engineering — Joint Mechanics',
  },
  {
    id: 'rightLeg',
    name: 'Right Leg',
    whatIsIt: 'The pressure garment section covering the astronaut\'s right leg from hip to ankle.',
    whatDoesItDo: 'Supports locomotion and load-bearing during surface traverses and sample collection.',
    marsProblem: 'Uneven Martian terrain requires a wide range of motion while maintaining pressure integrity.',
    concept: 'The same constant-volume joint architecture as the left leg, mirrored for the right side.',
    failureRisk: 'Restricted leg mobility from joint stiffness or damage could prevent return to the habitat.',
    stemCategory: 'Engineering — Joint Mechanics',
  },
  {
    id: 'boots',
    name: 'Boots',
    whatIsIt: 'Pressurized footwear that protects the feet and provides traction on the Martian surface.',
    whatDoesItDo: 'Maintain pressure around the feet while providing grip and insulation against the cold, abrasive Martian regolith.',
    marsProblem: 'Martian regolith is fine, sharp, and electrostatic — it clings to surfaces and abrades materials. Surface temperatures can reach -60°C.',
    concept: 'Multi-layer boot construction: an inner pressure bladder, a structural sole, and an outer omniphobic surface that repels dust.',
    failureRisk: 'Boot sole wear or seal failure would expose the foot to near-vacuum and extreme cold. Dust ingress degrades boot materials over time.',
    stemCategory: 'Materials Science — Protective Surfaces',
  },
];

const HIGHLIGHT_COLOR = new THREE.Color('#5b8def');
const SUIT_WHITE = new THREE.Color('#e8e8ec');
const SUIT_WHITE_HOVER = new THREE.Color('#b0c4e8');
const ACCENT_COLOR = new THREE.Color('#c0c0c8');

function PartMesh({
  partId,
  selected,
  onSelect,
  geometry,
  material,
  position,
  rotation,
  scale,
}: {
  partId: SuitPartId;
  selected: boolean;
  onSelect: (id: SuitPartId) => void;
  geometry: 'sphere' | 'box' | 'cylinder' | 'capsule';
  material: THREE.Material;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number] | number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (ref.current) {
      const mat = ref.current.material as THREE.MeshStandardMaterial;
      const target = selected ? HIGHLIGHT_COLOR : hovered ? SUIT_WHITE_HOVER : SUIT_WHITE;
      mat.color.lerp(target, 0.15);
      if (selected) {
        mat.emissive.lerp(new THREE.Color('#1a3060'), 0.1);
      } else {
        mat.emissive.lerp(new THREE.Color('#000000'), 0.1);
      }
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(partId);
  };

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handleOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  return (
    <mesh
      ref={ref}
      geometry={createGeometry(geometry)}
      material={material}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={handleClick}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
    />
  );
}

function createGeometry(type: string): THREE.BufferGeometry {
  switch (type) {
    case 'sphere':
      return new THREE.SphereGeometry(1, 32, 32);
    case 'box':
      return new THREE.BoxGeometry(1, 1, 1);
    case 'cylinder':
      return new THREE.CylinderGeometry(1, 1, 1, 24);
    case 'capsule':
      return new THREE.CapsuleGeometry(1, 1, 8, 16);
    default:
      return new THREE.BoxGeometry(1, 1, 1);
  }
}

function SuitModel({ selected, onSelect }: { selected: SuitPartId | null; onSelect: (id: SuitPartId) => void }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  // White suit material
  const suitMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: SUIT_WHITE.clone(),
      metalness: 0.15,
      roughness: 0.65,
    });
  }, []);

  // Accent material for joints/panels (slightly darker white)
  const accentMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: ACCENT_COLOR.clone(),
      metalness: 0.2,
      roughness: 0.6,
    });
  }, []);

  // Metallic gold visor material
  const visorMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#daa520'),
      metalness: 0.9,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85,
    });
  }, []);

  // Helper to clone suit material per part
  const partMaterial = () => {
    const m = suitMaterial.clone();
    return m;
  };

  return (
    <group ref={groupRef}>
      {/* Helmet */}
      <PartMesh
        partId="helmet"
        selected={selected === 'helmet'}
        onSelect={onSelect}
        geometry="sphere"
        material={partMaterial()}
        position={[0, 2.4, 0]}
        scale={[1.1, 1.25, 1.1]}
      />

      {/* Visor — metallic gold */}
      <PartMesh
        partId="visor"
        selected={selected === 'visor'}
        onSelect={onSelect}
        geometry="sphere"
        material={visorMaterial}
        position={[0, 2.35, 0.5]}
        scale={[0.75, 0.6, 0.35]}
      />

      {/* Torso */}
      <PartMesh
        partId="torso"
        selected={selected === 'torso'}
        onSelect={onSelect}
        geometry="box"
        material={partMaterial()}
        position={[0, 1.0, 0]}
        scale={[1.6, 2.0, 1.1]}
      />

      {/* Chest control panel detail */}
      <mesh position={[0, 1.1, 0.56]} material={accentMaterial}>
        <boxGeometry args={[0.6, 0.4, 0.02]} />
      </mesh>
      <mesh position={[-0.12, 1.15, 0.58]} material={new THREE.MeshStandardMaterial({ color: '#5b8def', emissive: '#2a4a70' })}>
        <circleGeometry args={[0.03, 16]} />
      </mesh>
      <mesh position={[0, 1.15, 0.58]} material={new THREE.MeshStandardMaterial({ color: '#e8704a', emissive: '#6a3020' })}>
        <circleGeometry args={[0.03, 16]} />
      </mesh>
      <mesh position={[0.12, 1.15, 0.58]} material={new THREE.MeshStandardMaterial({ color: '#4ade80', emissive: '#2a6030' })}>
        <circleGeometry args={[0.03, 16]} />
      </mesh>

      {/* Rear Entry System (back hatch) */}
      <PartMesh
        partId="rearEntry"
        selected={selected === 'rearEntry'}
        onSelect={onSelect}
        geometry="box"
        material={partMaterial()}
        position={[0, 1.0, -0.6]}
        scale={[0.9, 1.6, 0.15]}
      />

      {/* PLSS / Life Support Backpack */}
      <PartMesh
        partId="plss"
        selected={selected === 'plss'}
        onSelect={onSelect}
        geometry="box"
        material={partMaterial()}
        position={[0, 1.3, -0.95]}
        scale={[1.2, 1.8, 0.5]}
      />
      {/* PLSS detail rings */}
      <mesh position={[0, 1.8, -1.22]} material={accentMaterial} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.03, 8, 24]} />
      </mesh>
      <mesh position={[0, 1.3, -1.22]} material={accentMaterial} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.03, 8, 24]} />
      </mesh>
      <mesh position={[0, 0.8, -1.22]} material={accentMaterial} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.03, 8, 24]} />
      </mesh>

      {/* Left Arm */}
      <PartMesh
        partId="leftArm"
        selected={selected === 'leftArm'}
        onSelect={onSelect}
        geometry="capsule"
        material={partMaterial()}
        position={[-1.15, 1.2, 0]}
        rotation={[0, 0, Math.PI / 2 - 0.15]}
        scale={[0.35, 0.9, 0.35]}
      />
      {/* Left shoulder */}
      <mesh position={[-0.85, 1.9, 0]} material={accentMaterial}>
        <sphereGeometry args={[0.28, 16, 16]} />
      </mesh>

      {/* Right Arm */}
      <PartMesh
        partId="rightArm"
        selected={selected === 'rightArm'}
        onSelect={onSelect}
        geometry="capsule"
        material={partMaterial()}
        position={[1.15, 1.2, 0]}
        rotation={[0, 0, -(Math.PI / 2 - 0.15)]}
        scale={[0.35, 0.9, 0.35]}
      />
      {/* Right shoulder */}
      <mesh position={[0.85, 1.9, 0]} material={accentMaterial}>
        <sphereGeometry args={[0.28, 16, 16]} />
      </mesh>

      {/* Left Leg */}
      <PartMesh
        partId="leftLeg"
        selected={selected === 'leftLeg'}
        onSelect={onSelect}
        geometry="capsule"
        material={partMaterial()}
        position={[-0.4, -1.2, 0]}
        scale={[0.4, 1.2, 0.4]}
      />

      {/* Right Leg */}
      <PartMesh
        partId="rightLeg"
        selected={selected === 'rightLeg'}
        onSelect={onSelect}
        geometry="capsule"
        material={partMaterial()}
        position={[0.4, -1.2, 0]}
        scale={[0.4, 1.2, 0.4]}
      />

      {/* Boots */}
      <PartMesh
        partId="boots"
        selected={selected === 'boots'}
        onSelect={onSelect}
        geometry="sphere"
        material={partMaterial()}
        position={[-0.4, -2.5, 0.1]}
        scale={[0.4, 0.25, 0.55]}
      />
      <PartMesh
        partId="boots"
        selected={selected === 'boots'}
        onSelect={onSelect}
        geometry="sphere"
        material={partMaterial()}
        position={[0.4, -2.5, 0.1]}
        scale={[0.4, 0.25, 0.55]}
      />

      {/* Hip joint */}
      <mesh position={[0, 0.1, 0]} material={accentMaterial}>
        <boxGeometry args={[1.2, 0.4, 1.0]} />
      </mesh>

      {/* Knee joints */}
      <mesh position={[-0.4, -1.2, 0]} material={accentMaterial}>
        <sphereGeometry args={[0.22, 16, 16]} />
      </mesh>
      <mesh position={[0.4, -1.2, 0]} material={accentMaterial}>
        <sphereGeometry args={[0.22, 16, 16]} />
      </mesh>
    </group>
  );
}

function AstronautModel({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath);
  const { centeredScene, scale, offset } = useMemo(() => {
    const model = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const normalizedScale = 4.4 / Math.max(size.x, size.y, size.z);

    return {
      centeredScene: model,
      scale: normalizedScale,
      offset: center.multiplyScalar(-normalizedScale),
    };
  }, [scene]);

  return (
    <group scale={scale} position={[offset.x, offset.y, offset.z]}>
      <primitive object={centeredScene} />
    </group>
  );
}

function LoadingState() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <p className="text-[11px] font-mono-tech tracking-widest text-[#7da5f5] animate-pulse">LOADING ARGONAUT MODEL...</p>
    </div>
  );
}

class ModelErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

function useMaxDpr(): number {
  const [maxDpr, setMaxDpr] = useState(2);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    setMaxDpr(isMobile ? 1.5 : 2);
  }, []);

  return maxDpr;
}

export default function SuitVisual3D() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const [modelError, setModelError] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const { active } = useProgress();
  const maxDpr = useMaxDpr();
  const modelPath = usingFallback ? '/argonaut-astronaut.glb' : '/argonaut-suit.glb';

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleModelError = () => {
    if (usingFallback) {
      setModelError(true);
      return;
    }

    setUsingFallback(true);
  };

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: '560px' }}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, maxDpr]}
        frameloop={isVisible && !modelError ? 'demand' : 'never'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 6, 5]} intensity={1.1} />
        <directionalLight position={[-5, 3, -3]} intensity={0.45} color="#b7c9ef" />
        <pointLight position={[0, 1, 4]} intensity={0.35} color="#daa520" />

        <ModelErrorBoundary key={modelPath} onError={handleModelError}>
          <Suspense fallback={null}>
            <AstronautModel modelPath={modelPath} />
          </Suspense>
        </ModelErrorBoundary>

        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          minDistance={4.5}
          maxDistance={10}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 1.25}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.8}
          zoomSpeed={0.8}
          makeDefault
        />
      </Canvas>

      {active && !modelError && <LoadingState />}
      {modelError && (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none">
          <p className="max-w-xs text-xs font-mono-tech tracking-wide text-[#ef8b7a]">
            THE ARGONAUT SUIT MODEL COULD NOT BE LOADED.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => controlsRef.current?.reset()}
        className="absolute top-3 right-3 px-2.5 py-1.5 rounded-md border border-[rgba(91,141,239,0.3)] bg-[rgba(7,11,26,0.72)] text-[10px] font-mono-tech tracking-wider text-[#9aabd0] hover:text-white hover:border-[#5b8def] transition-colors"
      >
        RESET VIEW
      </button>

      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#5b8def] to-transparent animate-scan opacity-30" />
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-mono-tech text-[#5a6a83] tracking-wider pointer-events-none whitespace-nowrap">
        DRAG TO ROTATE · SCROLL TO ZOOM
      </div>
    </div>
  );
}
