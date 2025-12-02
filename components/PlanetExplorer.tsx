import React, { useState, useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Html, Billboard, Line } from '@react-three/drei';
import { Planet } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';
import { 
  Ruler, Thermometer, Clock, Scale, X, Activity, Globe, Zap, Scan, 
  Play, Pause, FastForward, Rewind, Focus, ChevronRight, Layers, Satellite
} from 'lucide-react';
import * as THREE from 'three';

// --- DATA ---
const celestialBodies: Planet[] = [
  { 
    name: 'Sun', 
    type: 'Star', 
    diameter: '1,392,700 km', 
    distanceFromSun: '0 AU', 
    dayLength: '600 hr', 
    yearLength: 'N/A', 
    moons: 0, 
    temp: '5,500°C', 
    gravity: 27.9, 
    color: '#FDB813', 
    description: "The Sun is the star at the center of the Solar System. It is a nearly perfect ball of hot plasma, heated to incandescence by nuclear fusion reactions in its core.",
    orbitRadius: 0,
    rotationSpeed: 0.002,
    size: 4,
    textureType: 'sun',
    composition: [{name: 'Hydrogen', value: 74}, {name: 'Helium', value: 24}, {name: 'Trace', value: 2}]
  },
  { 
    name: 'Mercury', 
    type: 'Terrestrial', 
    diameter: '4,880 km', 
    distanceFromSun: '0.39 AU', 
    dayLength: '1,408 hr', 
    yearLength: '88 days', 
    moons: 0, 
    temp: '167°C', 
    gravity: 0.38, 
    color: '#A5A5A5', 
    description: "Mercury is the smallest planet in the Solar System and the closest to the Sun. Its orbit around the Sun takes 87.97 Earth days, the shortest of all the Sun's planets.", 
    orbitRadius: 10,
    rotationSpeed: 0.004,
    size: 0.8,
    textureType: 'rock',
    composition: [{name: 'Oxygen', value: 42}, {name: 'Sodium', value: 29}, {name: 'Hydrogen', value: 22}]
  },
  { 
    name: 'Venus', 
    type: 'Terrestrial', 
    diameter: '12,104 km', 
    distanceFromSun: '0.72 AU', 
    dayLength: '5,832 hr', 
    yearLength: '225 days', 
    moons: 0, 
    temp: '464°C', 
    gravity: 0.9, 
    color: '#E3BB76', 
    description: "Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. As the brightest natural object in Earth's night sky after the Moon.", 
    orbitRadius: 15,
    rotationSpeed: 0.002,
    size: 1.1,
    textureType: 'gas',
    composition: [{name: 'CO2', value: 96}, {name: 'Nitrogen', value: 3.5}, {name: 'Other', value: 0.5}]
  },
  { 
    name: 'Earth', 
    type: 'Terrestrial', 
    diameter: '12,742 km', 
    distanceFromSun: '1.00 AU', 
    dayLength: '24 hr', 
    yearLength: '365 days', 
    moons: 1, 
    temp: '15°C', 
    gravity: 1.0, 
    color: '#22A6B3', 
    description: "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 29% of Earth's surface is land consisting of continents and islands.", 
    orbitRadius: 22,
    rotationSpeed: 0.01,
    size: 1.2,
    textureType: 'rock',
    composition: [{name: 'Nitrogen', value: 78}, {name: 'Oxygen', value: 21}, {name: 'Argon', value: 0.9}]
  },
  { 
    name: 'Mars', 
    type: 'Terrestrial', 
    diameter: '6,779 km', 
    distanceFromSun: '1.52 AU', 
    dayLength: '24.6 hr', 
    yearLength: '687 days', 
    moons: 2, 
    temp: '-65°C', 
    gravity: 0.38, 
    color: '#E05540', 
    description: "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System, being larger than only Mercury.", 
    orbitRadius: 30,
    rotationSpeed: 0.008,
    size: 0.9,
    textureType: 'rock',
    composition: [{name: 'CO2', value: 95}, {name: 'Nitrogen', value: 2.8}, {name: 'Argon', value: 2}]
  },
  { 
    name: 'Jupiter', 
    type: 'Gas Giant', 
    diameter: '139,820 km', 
    distanceFromSun: '5.20 AU', 
    dayLength: '9.9 hr', 
    yearLength: '12 years', 
    moons: 79, 
    temp: '-110°C', 
    gravity: 2.53, 
    color: '#D9A066', 
    description: "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass more than two and a half times that of all the other planets combined.", 
    orbitRadius: 45,
    rotationSpeed: 0.02,
    size: 3.2,
    textureType: 'gas',
    composition: [{name: 'Hydrogen', value: 90}, {name: 'Helium', value: 10}, {name: 'Other', value: 0.1}]
  },
  { 
    name: 'Saturn', 
    type: 'Gas Giant', 
    diameter: '116,460 km', 
    distanceFromSun: '9.58 AU', 
    dayLength: '10.7 hr', 
    yearLength: '29 years', 
    moons: 82, 
    temp: '-140°C', 
    gravity: 1.07, 
    color: '#EAD6B8', 
    description: "Saturn is the sixth planet from the Sun and the second-largest in the Solar System, after Jupiter. It is a gas giant with an average radius of about nine and a half times that of Earth.", 
    orbitRadius: 60,
    rotationSpeed: 0.018,
    size: 2.8,
    textureType: 'gas',
    composition: [{name: 'Hydrogen', value: 96}, {name: 'Helium', value: 3}, {name: 'Other', value: 1}]
  },
  { 
    name: 'Uranus', 
    type: 'Ice Giant', 
    diameter: '50,724 km', 
    distanceFromSun: '19.22 AU', 
    dayLength: '17.2 hr', 
    yearLength: '84 years', 
    moons: 27, 
    temp: '-195°C', 
    gravity: 0.89, 
    color: '#7DE5EE', 
    description: "Uranus is the seventh planet from the Sun. Its name is a reference to the Greek god of the sky, Uranus, who, according to Greek mythology, was the great-grandfather of Ares.", 
    orbitRadius: 75,
    rotationSpeed: 0.012,
    size: 2.0,
    textureType: 'ice',
    composition: [{name: 'Hydrogen', value: 82}, {name: 'Helium', value: 15}, {name: 'Methane', value: 2}]
  },
  { 
    name: 'Neptune', 
    type: 'Ice Giant', 
    diameter: '49,244 km', 
    distanceFromSun: '30.07 AU', 
    dayLength: '16.1 hr', 
    yearLength: '165 years', 
    moons: 14, 
    temp: '-200°C', 
    gravity: 1.14, 
    color: '#5B5DDF', 
    description: "Neptune is the eighth and farthest-known Solar planet from the Sun. In the Solar System, it is the fourth-largest planet by diameter, the third-most-massive planet, and the densest giant planet.", 
    orbitRadius: 90,
    rotationSpeed: 0.01,
    size: 1.9,
    textureType: 'ice',
    composition: [{name: 'Hydrogen', value: 80}, {name: 'Helium', value: 19}, {name: 'Methane', value: 1.5}]
  },
];

const issData: Planet = {
  name: 'ISS',
  type: 'Orbital Station',
  diameter: '109 m',
  distanceFromSun: '1.00 AU',
  dayLength: '92 min',
  yearLength: 'N/A',
  moons: 0,
  temp: '22°C',
  gravity: 0, 
  color: '#e2e8f0',
  description: "The International Space Station (ISS) is a modular space station in low Earth orbit. It is a multinational collaborative project involving five participating space agencies: NASA, Roscosmos, JAXA, ESA, and CSA.",
  orbitRadius: 0, // Relative to parent
  rotationSpeed: 0,
  size: 0.15,
  textureType: 'rock',
  composition: [{name: 'Nitrogen', value: 78}, {name: 'Oxygen', value: 21}, {name: 'Power', value: 120}]
};

// --- 3D COMPONENTS ---

const OrbitPath = ({ radius, color = "#38bdf8" }: { radius: number, color?: string }) => {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    return pts;
  }, [radius]);

  return <Line points={points} color={color} opacity={0.15} transparent lineWidth={1} />;
};

const SunGlow = ({ size }: { size: number }) => {
  return (
    <mesh>
      <sphereGeometry args={[size * 1.5, 32, 32]} />
      <meshBasicMaterial color="#ffaa00" transparent opacity={0.15} side={THREE.BackSide} />
    </mesh>
  );
};

const ISSModel = ({ onSelect, isSelected }: { onSelect: (p: Planet) => void, isSelected: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // ISS orbits Earth much faster than Earth rotates
      // Axis: tilted slightly
      const time = state.clock.getElapsedTime();
      // Orbit radius approx 1.8 units from center of Earth (Earth is 1.2 size)
      const r = 2.0;
      const speed = 0.5;
      
      groupRef.current.position.x = Math.cos(time * speed) * r;
      groupRef.current.position.z = Math.sin(time * speed) * r;
      groupRef.current.position.y = Math.sin(time * speed * 0.5) * 0.5; // Inclination
      
      groupRef.current.rotation.y += delta * 0.5;
      groupRef.current.rotation.z = Math.sin(time * 0.2) * 0.2;
    }
  });

  return (
    <group 
      ref={groupRef}
      onClick={(e) => { e.stopPropagation(); onSelect(issData); }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      {/* Station Body */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 0.6, 8]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Solar Panels */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.2, 0.02, 1.2]} />
        <meshStandardMaterial color="#1e3a8a" metalness={0.5} roughness={0.3} />
      </mesh>
      
      <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
         <boxGeometry args={[0.2, 0.02, 0.4]} />
         <meshStandardMaterial color="#cbd5e1" metalness={0.8} />
      </mesh>

      {/* Label */}
      <Html distanceFactor={80} position={[0, 0.5, 0]} center style={{ pointerEvents: 'none' }}>
        <div className={`transition-opacity duration-300 ${hovered || isSelected ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded border border-white/20">
             <Satellite size={10} className="text-space-accent" />
             <span className="text-[10px] font-mono text-white whitespace-nowrap">ISS</span>
          </div>
        </div>
      </Html>

      {isSelected && (
          <mesh>
             <sphereGeometry args={[0.8, 16, 16]} />
             <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.2} />
          </mesh>
      )}
    </group>
  );
};

const CelestialBodyMesh = ({ 
  data, 
  onSelect,
  isSelected,
  selectedPlanetName,
  simulationSpeed,
  isPaused,
  onPositionUpdate
}: { 
  data: Planet; 
  onSelect: (p: Planet) => void;
  isSelected: boolean;
  selectedPlanetName: string | undefined;
  simulationSpeed: number;
  isPaused: boolean;
  onPositionUpdate: (name: string, pos: THREE.Vector3) => void;
}) => {
  const positionGroupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const orbitAngle = useRef(Math.random() * Math.PI * 2);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state, delta) => {
    // 1. Update Orbit Position (The Group)
    if (positionGroupRef.current) {
        if (data.orbitRadius > 0) {
            if (!isPaused) {
               // Calculate speed based on distance (Kepler-ish simplified)
               const speed = (2 / Math.sqrt(data.orbitRadius)) * (simulationSpeed * 0.1);
               orbitAngle.current += speed * delta;
            }
    
            const x = Math.cos(orbitAngle.current) * data.orbitRadius;
            const z = Math.sin(orbitAngle.current) * data.orbitRadius;
            positionGroupRef.current.position.set(x, 0, z);
            
            // Report position for camera tracking
            onPositionUpdate(data.name, new THREE.Vector3(x, 0, z));
        } else {
            // Sun stays at 0
            onPositionUpdate(data.name, new THREE.Vector3(0, 0, 0));
        }
    }

    // 2. Update Self Rotation (The Mesh)
    if (meshRef.current) {
        if (!isPaused) {
            meshRef.current.rotation.y += data.rotationSpeed * (simulationSpeed * 0.1);
        }
    }
  });

  return (
    <group>
      {data.orbitRadius > 0 && <OrbitPath radius={data.orbitRadius} />}
      
      {/* Position Group: Moves around the Sun */}
      <group ref={positionGroupRef} position={[data.orbitRadius, 0, 0]}>
          
          {/* Planet Mesh: Rotates on Axis */}
          <mesh 
            ref={meshRef} 
            onClick={(e) => {
              e.stopPropagation();
              onSelect(data);
            }}
            onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
            onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
          >
            <sphereGeometry args={[data.size, 64, 64]} />
            <meshStandardMaterial 
              color={data.color} 
              emissive={data.textureType === 'sun' ? '#FDB813' : '#000000'}
              emissiveIntensity={data.textureType === 'sun' ? 2 : 0}
              roughness={data.textureType === 'gas' ? 1 : 0.7}
              metalness={data.textureType === 'rock' ? 0.2 : 0}
            />
            
            {/* Saturn Rings */}
            {data.name === 'Saturn' && (
              <mesh rotation={[-Math.PI / 3, 0, 0]}>
                <ringGeometry args={[data.size * 1.4, data.size * 2.5, 128]} />
                <meshStandardMaterial color="#C5A475" opacity={0.6} transparent side={THREE.DoubleSide} />
              </mesh>
            )}

            {/* Sun Aura */}
            {data.name === 'Sun' && <SunGlow size={data.size} />}
          </mesh>

          {/* Earth's Satellites */}
          {data.name === 'Earth' && (
             <ISSModel 
                onSelect={onSelect} 
                isSelected={selectedPlanetName === 'ISS'} 
             />
          )}

          {/* Selection Halo */}
          {isSelected && (
              <group>
                <mesh rotation={[-Math.PI / 2, 0, 0]}>
                   <ringGeometry args={[data.size * 1.5, data.size * 1.6, 64]} />
                   <meshBasicMaterial color="#38bdf8" side={THREE.DoubleSide} transparent opacity={0.5} />
                </mesh>
                <Billboard>
                    <mesh>
                      <ringGeometry args={[data.size * 1.8, data.size * 1.85, 64]} />
                      <meshBasicMaterial color="#38bdf8" transparent opacity={0.3} />
                    </mesh>
                </Billboard>
              </group>
          )}
          
          {/* Label */}
          {!isSelected && selectedPlanetName !== 'ISS' && (
            <Html distanceFactor={150} position={[0, data.size + 2, 0]} center style={{ pointerEvents: 'none' }}>
                <div className={`transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-60'}`}>
                <div className="flex flex-col items-center">
                    <span className="text-[10px] md:text-xs font-mono text-space-accent bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm border border-space-accent/30 whitespace-nowrap">
                        {data.name}
                    </span>
                    <div className="h-4 w-[1px] bg-space-accent/30"></div>
                </div>
                </div>
            </Html>
          )}

      </group>
    </group>
  );
};

// --- CAMERA CONTROLLER ---
const CameraController = ({ 
    selectedPlanet, 
    positions 
}: { 
    selectedPlanet: Planet | null, 
    positions: Map<string, THREE.Vector3> 
}) => {
    const { camera, controls } = useThree();
    const vec = useMemo(() => new THREE.Vector3(), []);
    const targetVec = useMemo(() => new THREE.Vector3(), []);
    
    useFrame(() => {
        const controlsInstance = controls as any;
        if (!controlsInstance) return;

        if (selectedPlanet) {
            let targetPos = new THREE.Vector3();
            
            // If selecting ISS, we need to track Earth but offset slightly differently?
            // Actually, for simplicity, if ISS is selected, we track Earth's position in the main map
            // but the camera might need to zoom in more.
            // However, the ISSModel is a child of Earth, so its world position is EarthPos + LocalPos.
            // Ideally we track the exact world position. 
            // Since we only track planets in `positions` map, let's just track Earth if ISS is selected.
            
            const trackingName = selectedPlanet.name === 'ISS' ? 'Earth' : selectedPlanet.name;
            const planetPos = positions.get(trackingName);
            
            if (planetPos) {
                targetVec.copy(planetPos);
                controlsInstance.target.lerp(targetVec, 0.1);
                
                // Adjust zoom min distance dynamically
                const minZoom = selectedPlanet.name === 'ISS' ? 3 : selectedPlanet.size * 5;
                const dist = camera.position.distanceTo(planetPos);
                
                if (dist < minZoom) {
                     const dir = new THREE.Vector3().subVectors(camera.position, planetPos).normalize();
                     camera.position.copy(planetPos).add(dir.multiplyScalar(minZoom));
                }
            }
        } else {
            targetVec.set(0, 0, 0);
            controlsInstance.target.lerp(targetVec, 0.05);
        }
        
        controlsInstance.update();
    });

    return null;
}

// --- UI OVERLAY COMPONENTS ---

const PlanetDetails = ({ planet, onClose }: { planet: Planet, onClose: () => void }) => {
  const isStation = planet.type === 'Orbital Station';
  
  // Real-time telemetry simulation state for ISS
  const [telemetry, setTelemetry] = useState({
      altitude: 408.0,
      speed: 27600
  });

  useEffect(() => {
    if (isStation) {
        // Update telemetry every 1.5 seconds with random fluctuations
        const interval = setInterval(() => {
            setTelemetry(prev => ({
                altitude: +(408 + (Math.random() - 0.5) * 1.5).toFixed(2),
                speed: Math.floor(27600 + (Math.random() - 0.5) * 35)
            }));
        }, 1500);
        return () => clearInterval(interval);
    }
  }, [isStation]);

  return (
    <div className="absolute top-20 right-4 w-96 max-h-[calc(100vh-140px)] flex flex-col z-20 pointer-events-none">
      <div className="pointer-events-auto bg-black/80 backdrop-blur-xl border border-white/10 rounded-lg overflow-hidden flex flex-col animate-fade-in-right shadow-2xl">
        
        {/* Header */}
        <div className="p-5 border-b border-white/10 bg-gradient-to-r from-space-900 to-transparent relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-20">
                <Scan size={60} className="text-space-accent animate-spin-slow" />
            </div>
            <div className="relative z-10">
                <h2 className="text-3xl font-display font-bold text-white uppercase tracking-wider mb-1">
                {planet.name}
                </h2>
                <span className="text-space-accent text-xs font-mono uppercase tracking-[0.2em] border border-space-accent/30 px-2 py-1 rounded-sm">
                {planet.type}
                </span>
            </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-6 overflow-y-auto custom-scrollbar">
          
          <p className="text-gray-300 text-sm leading-relaxed font-light">
            {planet.description}
          </p>

          <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10 rounded overflow-hidden">
             {isStation ? (
                <>
                    <div className="bg-space-950/80 p-3 flex flex-col">
                        <span className="text-[10px] uppercase text-gray-500 font-bold mb-1 flex items-center gap-1"><Activity size={10} className="animate-pulse text-green-400"/> Altitude</span>
                        <span className="font-mono text-sm text-white">{telemetry.altitude.toFixed(2)} km</span>
                    </div>
                    <div className="bg-space-950/80 p-3 flex flex-col">
                        <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Speed</span>
                        <span className="font-mono text-sm text-white">{telemetry.speed.toLocaleString()} km/h</span>
                    </div>
                    <div className="bg-space-950/80 p-3 flex flex-col">
                        <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Crew</span>
                        <span className="font-mono text-sm text-white">7 Active</span>
                    </div>
                    <div className="bg-space-950/80 p-3 flex flex-col">
                        <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Orbits/Day</span>
                        <span className="font-mono text-sm text-white">15.5</span>
                    </div>
                </>
             ) : (
                <>
                    <div className="bg-space-950/80 p-3 flex flex-col">
                        <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Diameter</span>
                        <span className="font-mono text-sm text-white">{planet.diameter}</span>
                    </div>
                    <div className="bg-space-950/80 p-3 flex flex-col">
                        <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Temp</span>
                        <span className="font-mono text-sm text-white">{planet.temp}</span>
                    </div>
                    <div className="bg-space-950/80 p-3 flex flex-col">
                        <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Gravity</span>
                        <span className="font-mono text-sm text-white">{planet.gravity} G</span>
                    </div>
                    <div className="bg-space-950/80 p-3 flex flex-col">
                        <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Day Length</span>
                        <span className="font-mono text-sm text-white">{planet.dayLength}</span>
                    </div>
                </>
             )}
          </div>

          <div>
             <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Activity size={12} /> {isStation ? 'Systems Status' : 'Composition'}
             </h3>
             <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={planet.composition} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={60} tick={{fontSize: 10, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                        <Bar dataKey="value" barSize={12} radius={[0, 4, 4, 0]}>
                            {planet.composition.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#38bdf8' : '#475569'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

          <button onClick={onClose} className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-xs font-bold uppercase tracking-widest transition-all rounded flex items-center justify-center gap-2 group">
            <ChevronRight size={14} className="group-hover:-translate-x-1 transition-transform rotate-180" /> 
            Return to Solar System
          </button>

        </div>
      </div>
    </div>
  );
};

const SimulationControls = ({ 
    speed, 
    setSpeed, 
    isPaused, 
    setIsPaused 
}: { 
    speed: number, 
    setSpeed: (s: number) => void, 
    isPaused: boolean, 
    setIsPaused: (p: boolean) => void 
}) => {
    return (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
            
            <div className="flex items-center gap-1 bg-black/80 backdrop-blur-md border border-white/10 p-1 rounded-full shadow-2xl">
                <button 
                    onClick={() => setSpeed(Math.max(1, speed / 2))} 
                    className="p-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
                    title="Slower"
                >
                    <Rewind size={20} fill="currentColor" className="opacity-50" />
                </button>

                <button 
                    onClick={() => setIsPaused(!isPaused)} 
                    className="w-12 h-12 flex items-center justify-center bg-white text-black rounded-full hover:scale-105 transition-transform shadow-lg shadow-white/10 mx-2"
                    title={isPaused ? "Play" : "Pause"}
                >
                    {isPaused ? <Play size={24} fill="currentColor" className="ml-1" /> : <Pause size={24} fill="currentColor" />}
                </button>

                <button 
                    onClick={() => setSpeed(Math.min(100, speed * 2))} 
                    className="p-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all"
                    title="Faster"
                >
                    <FastForward size={20} fill="currentColor" className="opacity-50" />
                </button>
            </div>

            <div className="flex items-center gap-3 px-4 py-1.5 bg-black/60 backdrop-blur rounded-full border border-white/5 text-[10px] font-mono text-gray-400">
               <span className="flex items-center gap-1"><Clock size={10} /> {isPaused ? 'PAUSED' : `T+ ${speed}x`}</span>
               <span className="w-[1px] h-3 bg-white/10"></span>
               <span className="text-space-accent">LIVE SIMULATION</span>
            </div>
        </div>
    );
};

const PlanetExplorer: React.FC = () => {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const positions = useRef(new Map<string, THREE.Vector3>()).current;

  const handlePositionUpdate = (name: string, pos: THREE.Vector3) => {
    positions.set(name, pos);
  };

  return (
    <div className="w-full h-full relative bg-black min-h-screen">
       {/* UI Overlays */}
       <div className="absolute top-20 left-4 z-10">
          <button 
             onClick={() => setSelectedPlanet(null)}
             className={`px-4 py-2 rounded-full backdrop-blur-md border transition-all ${!selectedPlanet ? 'bg-space-accent text-space-950 border-space-accent' : 'bg-black/50 text-white border-white/20 hover:bg-white/10'}`}
          >
             Solar System View
          </button>
       </div>

       {selectedPlanet && (
          <PlanetDetails 
             planet={selectedPlanet} 
             onClose={() => setSelectedPlanet(null)} 
          />
       )}

       <SimulationControls 
          speed={simulationSpeed} 
          setSpeed={setSimulationSpeed}
          isPaused={isPaused}
          setIsPaused={setIsPaused}
       />

       {/* 3D Scene */}
       <Canvas camera={{ position: [0, 20, 45], fov: 45 }}>
          <color attach="background" args={['#020617']} />
          <ambientLight intensity={0.1} />
          <pointLight position={[0, 0, 0]} intensity={2} decay={0} distance={1000} color="#ffaa00" />
          
          <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          <CameraController selectedPlanet={selectedPlanet} positions={positions} />
          <OrbitControls 
             enablePan={true} 
             enableZoom={true} 
             minDistance={5} 
             maxDistance={200} 
             makeDefault
          />

          {celestialBodies.map((planet) => (
             <CelestialBodyMesh 
                key={planet.name} 
                data={planet} 
                onSelect={setSelectedPlanet}
                isSelected={selectedPlanet?.name === planet.name}
                selectedPlanetName={selectedPlanet?.name}
                simulationSpeed={simulationSpeed}
                isPaused={isPaused}
                onPositionUpdate={handlePositionUpdate}
             />
          ))}
       </Canvas>
    </div>
  );
};

export default PlanetExplorer;