import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/* Procedural Tire Tread Color + Bump maps (deep charcoal ribs, subtle sidewall ring) */
function createTireTextures() {
  const w = 512;
  const h = 512;
  const colorC = document.createElement('canvas');
  colorC.width = w;
  colorC.height = h;
  const cCtx = colorC.getContext('2d');

  const bumpC = document.createElement('canvas');
  bumpC.width = w;
  bumpC.height = h;
  const bCtx = bumpC.getContext('2d');

  // Satin dark rubber base
  cCtx.fillStyle = '#2b3038';
  cCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#888888';
  bCtx.fillRect(0, 0, w, h);

  // Darker tread shoulder band across middle of Lathe UV
  cCtx.fillStyle = '#1f242a';
  cCtx.fillRect(108, 0, 296, h);

  // Circumferential rain channels
  const grooves = [156, 218, 294, 356];
  for (const x of grooves) {
    cCtx.fillStyle = '#090b0d';
    cCtx.fillRect(x, 0, 15, h);
    bCtx.fillStyle = '#050505';
    bCtx.fillRect(x, 0, 15, h);
  }

  // Angled shoulder blocks / siping
  cCtx.strokeStyle = '#0b0d10';
  cCtx.lineWidth = 9;
  bCtx.strokeStyle = '#101010';
  bCtx.lineWidth = 10;

  for (let y = -64; y < h + 64; y += 34) {
    // Left shoulder
    cCtx.beginPath(); cCtx.moveTo(100, y); cCtx.lineTo(154, y + 22); cCtx.stroke();
    bCtx.beginPath(); bCtx.moveTo(100, y); bCtx.lineTo(154, y + 22); bCtx.stroke();
    // Right shoulder
    cCtx.beginPath(); cCtx.moveTo(412, y); cCtx.lineTo(358, y + 22); cCtx.stroke();
    bCtx.beginPath(); bCtx.moveTo(412, y); bCtx.lineTo(358, y + 22); bCtx.stroke();
    // Center directional chevrons
    cCtx.beginPath(); cCtx.moveTo(234, y + 8); cCtx.lineTo(256, y - 6); cCtx.lineTo(278, y + 8); cCtx.stroke();
    bCtx.beginPath(); bCtx.moveTo(234, y + 8); bCtx.lineTo(256, y - 6); bCtx.lineTo(278, y + 8); bCtx.stroke();
  }

  // Subtle sidewall molding ring
  cCtx.fillStyle = '#3a414c';
  cCtx.fillRect(46, 0, 6, h);
  cCtx.fillRect(460, 0, 6, h);

  const map = new THREE.CanvasTexture(colorC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 6);

  const bumpMap = new THREE.CanvasTexture(bumpC);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(1, 6);

  return { map, bumpMap };
}

/* Procedural Rotor Brushed Steel + Cross-Drilled Textures */
function createRotorTextures() {
  const size = 512;
  const colorC = document.createElement('canvas');
  colorC.width = size;
  colorC.height = size;
  const cCtx = colorC.getContext('2d');

  const bumpC = document.createElement('canvas');
  bumpC.width = size;
  bumpC.height = size;
  const bCtx = bumpC.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;

  cCtx.fillStyle = '#c0c7d0';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let r = 82; r < 252; r += 2) {
    const shade = 166 + Math.round(Math.sin(r * 0.72) * 26);
    cCtx.strokeStyle = `rgb(${shade},${shade + 4},${shade + 9})`;
    cCtx.lineWidth = 1.4;
    cCtx.beginPath();
    cCtx.arc(cx, cy, r, 0, Math.PI * 2);
    cCtx.stroke();

    const bs = 115 + Math.round(Math.sin(r * 0.72) * 20);
    bCtx.strokeStyle = `rgb(${bs},${bs},${bs})`;
    bCtx.lineWidth = 1.2;
    bCtx.beginPath();
    bCtx.arc(cx, cy, r, 0, Math.PI * 2);
    bCtx.stroke();
  }

  cCtx.fillStyle = '#252a32';
  cCtx.beginPath();
  cCtx.arc(cx, cy, 114, 0, Math.PI * 2);
  cCtx.fill();

  for (let i = 0; i < 8; i++) {
    const baseA = (i / 8) * Math.PI * 2;
    for (let j = 0; j < 3; j++) {
      const dist = 148 + j * 33;
      const a = baseA + j * 0.14;
      const x = cx + Math.cos(a) * dist;
      const y = cy + Math.sin(a) * dist;
      cCtx.fillStyle = '#14171c';
      cCtx.beginPath(); cCtx.arc(x, y, 6.2, 0, Math.PI * 2); cCtx.fill();
      bCtx.fillStyle = '#000000';
      bCtx.beginPath(); bCtx.arc(x, y, 7.2, 0, Math.PI * 2); bCtx.fill();
    }
    const slotA = baseA + Math.PI / 8;
    cCtx.strokeStyle = '#1c2128';
    cCtx.lineWidth = 5;
    cCtx.lineCap = 'round';
    cCtx.beginPath();
    cCtx.moveTo(cx + Math.cos(slotA) * 136, cy + Math.sin(slotA) * 136);
    cCtx.lineTo(cx + Math.cos(slotA + 0.16) * 234, cy + Math.sin(slotA + 0.16) * 234);
    cCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorC);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bumpC);
  return { map, bumpMap };
}

/* Sculpted LatheGeometry tire profile with subtle shoulder bevels */
function createTireGeometry() {
  const pts = [
    new THREE.Vector2(1.28, -0.46),
    new THREE.Vector2(1.34, -0.50),
    new THREE.Vector2(1.56, -0.52),
    new THREE.Vector2(1.76, -0.47),
    new THREE.Vector2(1.86, -0.37),
    new THREE.Vector2(1.88, -0.22),
    new THREE.Vector2(1.89, 0.0),
    new THREE.Vector2(1.88, 0.22),
    new THREE.Vector2(1.86, 0.37),
    new THREE.Vector2(1.76, 0.47),
    new THREE.Vector2(1.56, 0.52),
    new THREE.Vector2(1.34, 0.50),
    new THREE.Vector2(1.28, 0.46),
    new THREE.Vector2(1.25, 0.0),
    new THREE.Vector2(1.28, -0.46),
  ];
  const geo = new THREE.LatheGeometry(pts, 72);
  geo.rotateX(Math.PI / 2);
  return geo;
}

/* CNC Alloy Rim Barrel */
function createAlloyBarrelGeometry() {
  const pts = [
    new THREE.Vector2(1.19, -0.48),
    new THREE.Vector2(1.33, -0.50),
    new THREE.Vector2(1.33, -0.43),
    new THREE.Vector2(1.25, -0.38),
    new THREE.Vector2(1.25, 0.38),
    new THREE.Vector2(1.34, 0.44),
    new THREE.Vector2(1.34, 0.50),
    new THREE.Vector2(1.19, 0.50),
    new THREE.Vector2(1.19, -0.48),
  ];
  const geo = new THREE.LatheGeometry(pts, 72);
  geo.rotateX(Math.PI / 2);
  return geo;
}

/* SEAMLESS 5-SPLIT-SPOKE FORGED ALLOY FACE (zero boxy gaps!) */
function createAlloyFaceGeometry() {
  const outerShape = new THREE.Shape();
  outerShape.absarc(0, 0, 1.26, 0, Math.PI * 2, false);

  // Center bore hole
  const bore = new THREE.Path();
  bore.absarc(0, 0, 0.25, 0, Math.PI * 2, true);
  outerShape.holes.push(bore);

  // Punch 5 wide sculpted petal windows + 5 narrow twin-spoke slots
  const numSpokes = 5;
  for (let i = 0; i < numSpokes; i++) {
    const aMid = (i / numSpokes) * Math.PI * 2;
    const nextA = ((i + 1) / numSpokes) * Math.PI * 2;

    // Wide outer cooling window between twin spoke pairs
    const wStart = aMid + 0.23;
    const wEnd = nextA - 0.23;
    const win = new THREE.Path();
    win.absarc(0, 0, 0.56, wStart, wEnd, false);
    win.absarc(0, 0, 1.15, wEnd - 0.04, wStart + 0.04, true);
    win.closePath();
    outerShape.holes.push(win);

    // Narrow sleek split channel INSIDE each spoke pair
    const sStart = aMid - 0.065;
    const sEnd = aMid + 0.065;
    const split = new THREE.Path();
    split.absarc(0, 0, 0.62, sStart, sEnd, false);
    split.absarc(0, 0, 1.13, sEnd - 0.015, sStart + 0.015, true);
    split.closePath();
    outerShape.holes.push(split);
  }

  const geo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 48,
  });
  geo.center();
  return geo;
}

/* Detailed 6-Piston Monoblock Brake Caliper */
function createCaliperGeometry() {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 1.36, -0.34, 0.34, false);
  shape.absarc(0, 0, 0.85, 0.34, -0.34, true);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 4,
    curveSegments: 28,
  });
  geo.center();
  return geo;
}

function createPadGeometry() {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 1.14, -0.25, 0.25, false);
  shape.absarc(0, 0, 0.80, 0.25, -0.25, true);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.center();
  return geo;
}

function WheelAssembly({ scrollProgressRef }) {
  const rootRef = useRef();
  const hubRef = useRef();
  const innerPadRef = useRef();
  const rotorRef = useRef();
  const outerPadRef = useRef();
  const caliperRef = useRef();
  const tireRef = useRef();
  const rimRef = useRef();
  const boltsRef = useRef();
  const smoothedProgress = useRef(0);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const { size, pointer } = useThree();

  const assets = useMemo(() => {
    const tireTex = createTireTextures();
    const rotorTex = createRotorTextures();
    return {
      tireMap: tireTex.map,
      tireBump: tireTex.bumpMap,
      rotorMap: rotorTex.map,
      rotorBump: rotorTex.bumpMap,
      tireGeo: createTireGeometry(),
      barrelGeo: createAlloyBarrelGeometry(),
      faceGeo: createAlloyFaceGeometry(),
      caliperGeo: createCaliperGeometry(),
      padGeo: createPadGeometry(),
    };
  }, []);

  useEffect(() => {
    return () => {
      assets.tireMap.dispose();
      assets.tireBump.dispose();
      assets.rotorMap.dispose();
      assets.rotorBump.dispose();
      assets.tireGeo.dispose();
      assets.barrelGeo.dispose();
      assets.faceGeo.dispose();
      assets.caliperGeo.dispose();
      assets.padGeo.dispose();
    };
  }, [assets]);

  const lugAngles = useMemo(
    () => [0, 1, 2, 3, 4].map((i) => (i / 5) * Math.PI * 2 + 0.314),
    []
  );
  const coolingVanes = useMemo(
    () => Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const target = THREE.MathUtils.clamp(scrollProgressRef.current || 0, 0, 1);
    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      target,
      1 - Math.exp(-dt * 8)
    );
    const p = smoothedProgress.current;

    const isNarrow = size.width < 640;
    // Smaller balanced scale lowered cleanly beneath the PRECISION / BRAKE & DRIVE headline
    const baseScale = isNarrow ? 0.44 : THREE.MathUtils.lerp(0.6, 0.52, p);

    if (rootRef.current) {
      rootRef.current.scale.setScalar(baseScale);
      pointerTarget.current.x = THREE.MathUtils.lerp(
        pointerTarget.current.x,
        isNarrow ? 0 : pointer.x * 0.12,
        1 - Math.exp(-dt * 4)
      );
      pointerTarget.current.y = THREE.MathUtils.lerp(
        pointerTarget.current.y,
        isNarrow ? 0 : pointer.y * 0.08,
        1 - Math.exp(-dt * 4)
      );

      // Clean 3/4 view -> wide lateral isometric exploded stack so all 5 layers separate with ZERO overlap
      rootRef.current.rotation.y = THREE.MathUtils.lerp(-0.36, -0.98, p) + pointerTarget.current.x;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(0.11, 0.18, p) - pointerTarget.current.y;
      rootRef.current.position.y =
        (isNarrow ? 0.14 : THREE.MathUtils.lerp(-0.22, -0.26, p)) +
        Math.sin(state.clock.elapsedTime * 0.85) * 0.025;
      rootRef.current.position.x = isNarrow ? 0 : THREE.MathUtils.lerp(0.1, -0.04, p);
    }

    const spinSpeed = THREE.MathUtils.lerp(0.24, 0.05, p);
    if (tireRef.current) tireRef.current.rotation.z += dt * spinSpeed;
    if (rimRef.current) rimRef.current.rotation.z += dt * spinSpeed;
    if (rotorRef.current) rotorRef.current.rotation.z += dt * spinSpeed;
    if (boltsRef.current) boltsRef.current.rotation.z += dt * spinSpeed;

    // Clean, non-overlapping axial separation order:
    // BACK -> Hub (-2.6) | InnerPad (-1.85) | Rotor (-1.25) | OuterPad (-0.72) | Tire (0.15) | AlloyRim (+1.48) | Bolts (+2.42) -> FRONT
    if (hubRef.current) hubRef.current.position.z = THREE.MathUtils.lerp(-0.32, -2.55, p);
    if (innerPadRef.current) innerPadRef.current.position.z = THREE.MathUtils.lerp(-0.20, -1.82, p);
    if (rotorRef.current) rotorRef.current.position.z = THREE.MathUtils.lerp(-0.08, -1.25, p);
    if (outerPadRef.current) outerPadRef.current.position.z = THREE.MathUtils.lerp(0.04, -0.72, p);

    // Caliper lifts completely radially clear above rotor — ZERO tire intersection!
    if (caliperRef.current) {
      caliperRef.current.position.x = THREE.MathUtils.lerp(0.96, 1.56, p);
      caliperRef.current.position.y = THREE.MathUtils.lerp(0.45, 0.96, p);
      caliperRef.current.position.z = THREE.MathUtils.lerp(-0.08, -1.25, p);
      caliperRef.current.rotation.z = THREE.MathUtils.lerp(0.44, 0.56, p);
    }

    if (tireRef.current) tireRef.current.position.z = THREE.MathUtils.lerp(0.0, 0.25, p);
    if (rimRef.current) rimRef.current.position.z = THREE.MathUtils.lerp(0.0, 1.55, p);
    if (boltsRef.current) boltsRef.current.position.z = THREE.MathUtils.lerp(0.42, 2.48, p);
  });

  return (
    <group ref={rootRef}>
      {/* 05 · Forged Wheel Hub & Threaded Studs */}
      <group ref={hubRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.7, 0.7, 0.18, 40]} />
          <meshStandardMaterial color="#303741" metalness={0.85} roughness={0.34} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.16]}>
          <cylinderGeometry args={[0.3, 0.32, 0.22, 32]} />
          <meshStandardMaterial color="#677280" metalness={0.9} roughness={0.26} />
        </mesh>
        {lugAngles.map((a, idx) => (
          <mesh
            key={`stud-${idx}`}
            rotation={[Math.PI / 2, 0, 0]}
            position={[Math.cos(a) * 0.44, Math.sin(a) * 0.44, 0.18]}
          >
            <cylinderGeometry args={[0.036, 0.036, 0.26, 12]} />
            <meshStandardMaterial color="#bcc4ce" metalness={0.95} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Inner Brake Pad */}
      <group ref={innerPadRef} position={[0.88, 0.42, -0.2]} rotation={[0, 0, 0.44]}>
        <mesh geometry={assets.padGeo}>
          <meshStandardMaterial color="#2a2e35" metalness={0.35} roughness={0.82} />
        </mesh>
      </group>

      {/* 04 · Vented Cross-Drilled Cast-Iron Brake Rotor */}
      <group ref={rotorRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.075]}>
          <cylinderGeometry args={[1.18, 1.18, 0.06, 64]} />
          <meshStandardMaterial
            map={assets.rotorMap}
            bumpMap={assets.rotorBump}
            bumpScale={0.022}
            metalness={0.88}
            roughness={0.3}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.075]}>
          <cylinderGeometry args={[1.18, 1.18, 0.06, 64]} />
          <meshStandardMaterial
            map={assets.rotorMap}
            bumpMap={assets.rotorBump}
            bumpScale={0.022}
            metalness={0.85}
            roughness={0.34}
          />
        </mesh>
        {coolingVanes.map((a, i) => (
          <mesh key={`vane-${i}`} position={[Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0]} rotation={[0, 0, a]}>
            <boxGeometry args={[0.42, 0.025, 0.1]} />
            <meshStandardMaterial color="#3d444e" metalness={0.8} roughness={0.48} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.08]}>
          <cylinderGeometry args={[0.56, 0.62, 0.2, 40]} />
          <meshStandardMaterial color="#262c34" metalness={0.78} roughness={0.42} />
        </mesh>
      </group>

      {/* Outer Brake Pad */}
      <group ref={outerPadRef} position={[0.88, 0.42, 0.04]} rotation={[0, 0, 0.44]}>
        <mesh geometry={assets.padGeo}>
          <meshStandardMaterial color="#333841" metalness={0.38} roughness={0.76} />
        </mesh>
      </group>

      {/* 03 · Detailed Heritage-Rust 6-Piston Monoblock Caliper */}
      <group ref={caliperRef} position={[0.96, 0.45, -0.08]} rotation={[0, 0, 0.44]}>
        <mesh geometry={assets.caliperGeo}>
          <meshPhysicalMaterial
            color="#a63429"
            metalness={0.38}
            roughness={0.26}
            clearcoat={0.85}
            clearcoatRoughness={0.14}
          />
        </mesh>
        {/* 3 Stepped piston ribs flush on outer caliper face (caliperGeo is centered!) */}
        {[-0.2, 0, 0.2].map((off, i) => (
          <group key={`piston-${i}`} position={[0.02, off, 0.205]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.068, 0.078, 0.06, 20]} />
              <meshStandardMaterial color="#8f291f" metalness={0.45} roughness={0.3} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.03]}>
              <cylinderGeometry args={[0.036, 0.036, 0.04, 16]} />
              <meshStandardMaterial color="#d9dfe6" metalness={0.96} roughness={0.16} />
            </mesh>
          </group>
        ))}
        {/* Top bleed nipple & bottom brake line port flush on caliper housing */}
        <mesh position={[-0.02, 0.44, 0]} rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.03, 0.035, 0.14, 12]} />
          <meshStandardMaterial color="#c9d0d8" metalness={0.94} roughness={0.22} />
        </mesh>
        <mesh position={[-0.02, -0.42, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.038, 0.038, 0.1, 12]} />
          <meshStandardMaterial color="#252b33" metalness={0.8} roughness={0.36} />
        </mesh>
      </group>

      {/* 01 · Sculpted Performance Tire with Real Tread Maps */}
      <group ref={tireRef}>
        <mesh geometry={assets.tireGeo}>
          <meshStandardMaterial
            map={assets.tireMap}
            bumpMap={assets.tireBump}
            bumpScale={0.11}
            metalness={0.08}
            roughness={0.82}
          />
        </mesh>
      </group>

      {/* 02 · Seamless CNC-Machined 5-Split-Spoke Alloy Rim */}
      <group ref={rimRef}>
        <mesh geometry={assets.barrelGeo}>
          <meshStandardMaterial color="#a6aeb9" metalness={0.92} roughness={0.25} />
        </mesh>
        {/* Seamless extruded split-spoke face */}
        <mesh geometry={assets.faceGeo} position={[0, 0, 0.34]}>
          <meshStandardMaterial color="#c2c9d2" metalness={0.94} roughness={0.2} />
        </mesh>
        {/* Heritage rust machined lip accent */}
        <mesh position={[0, 0, 0.495]}>
          <torusGeometry args={[1.29, 0.014, 12, 64]} />
          <meshStandardMaterial color="#a63429" metalness={0.55} roughness={0.32} />
        </mesh>
      </group>

      {/* Chrome Lug Bolts + Center Cap */}
      <group ref={boltsRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.23, 0.24, 0.09, 32]} />
          <meshStandardMaterial color="#1f242b" metalness={0.75} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0, 0.048]}>
          <torusGeometry args={[0.18, 0.014, 12, 32]} />
          <meshStandardMaterial color="#a63429" metalness={0.5} roughness={0.32} />
        </mesh>
        {lugAngles.map((a, idx) => (
          <mesh
            key={`lug-${idx}`}
            rotation={[Math.PI / 2, 0, 0]}
            position={[Math.cos(a) * 0.44, Math.sin(a) * 0.44, -0.02]}
          >
            <cylinderGeometry args={[0.056, 0.056, 0.14, 6]} />
            <meshStandardMaterial color="#e0e5eb" metalness={0.96} roughness={0.14} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function AutoWheelScene({ scrollProgressRef, active = true, onError }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0.2, 7.6], fov: 35, near: 0.1, far: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        const el = gl.domElement;
        const handleLost = (e) => {
          e.preventDefault();
          onError?.();
        };
        el.addEventListener('webglcontextlost', handleLost, false);
      }}
      className="h-full w-full"
    >
      {/* Deeper cinematic studio lighting: stronger key-to-shadow ratio, razor rim backlight & warm rust lower arc flare */}
      <hemisphereLight args={['#a9b5c4', '#080a0d', 0.28]} />
      <directionalLight position={[5.2, 6.8, 5.5]} intensity={3.8} color="#ffffff" />
      <directionalLight position={[-6.2, 4.4, -4.8]} intensity={4.1} color="#dce8f8" />
      <pointLight position={[2.8, -2.6, 1.2]} intensity={24} distance={12} color="#c43e30" />
      <pointLight position={[-3.4, 2.2, -2.0]} intensity={10} distance={10} color="#6b809a" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.6}
          position={[0, 7, 2.5]}
          rotation={[Math.PI / 2.15, 0, 0]}
          scale={[12, 3.2, 1]}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[-6.5, 1.8, 1.2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 3, 1]}
          color="#d5e2f2"
        />
        <Lightformer
          form="circle"
          intensity={4.2}
          position={[5.5, -1.8, -2.5]}
          rotation={[0, -Math.PI / 1.8, 0]}
          scale={5}
          color="#e05646"
        />
      </Environment>

      <WheelAssembly scrollProgressRef={scrollProgressRef} />
    </Canvas>
  );
}
