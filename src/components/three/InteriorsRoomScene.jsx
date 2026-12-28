import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/* Procedural warm teak oak flooring texture */
function createWoodFloorTexture() {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#c4a882';
  ctx.fillRect(0, 0, w, h);

  const plankH = 42;
  for (let y = 0; y < h; y += plankH) {
    const shade = (y / plankH) % 3;
    ctx.fillStyle = shade === 0 ? '#be9f78' : shade === 1 ? '#cbb18d' : '#b79770';
    ctx.fillRect(0, y, w, plankH - 1);

    // Subtle wood grain lines
    ctx.strokeStyle = 'rgba(72, 48, 28, 0.08)';
    ctx.lineWidth = 1;
    for (let g = 0; g < 6; g++) {
      ctx.beginPath();
      ctx.moveTo(0, y + 6 + g * 5);
      ctx.lineTo(w, y + 8 + g * 5);
      ctx.stroke();
    }

    // Plank seam
    ctx.strokeStyle = 'rgba(78, 56, 36, 0.22)';
    ctx.beginPath();
    ctx.moveTo(0, y + plankH);
    ctx.lineTo(w, y + plankH);
    ctx.stroke();

    // Vertical end joint
    const offset = ((y / plankH) * 140) % w;
    ctx.beginPath();
    ctx.moveTo(offset, y);
    ctx.lineTo(offset, y + plankH);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/* Procedural minimalist framed abstract art canvas */
function createArtTexture() {
  const w = 256;
  const h = 320;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#efe9de';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#b9936d';
  ctx.beginPath();
  ctx.arc(128, 128, 68, Math.PI, 0);
  ctx.fill();

  ctx.fillStyle = '#403830';
  ctx.fillRect(58, 152, 140, 108);

  ctx.fillStyle = '#dfd5c6';
  ctx.beginPath();
  ctx.arc(128, 206, 26, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function MiniatureLivingRoom({ scrollRef, pointerRef, active }) {
  const { camera } = useThree();
  const smoothScroll = useRef(0);
  const lampGlowRef = useRef(null);

  const { woodTex, artTex } = useMemo(() => {
    return {
      woodTex: createWoodFloorTexture(),
      artTex: createArtTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      woodTex.dispose();
      artTex.dispose();
    };
  }, [woodTex, artTex]);

  useFrame((state, delta) => {
    if (!active) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollRef.current,
      Math.min(1, dt * 4)
    );
    const s = smoothScroll.current;

    // Camera glides smoothly FORWARD & slightly LOWER into the miniature room on scroll!
    const targetX = THREE.MathUtils.lerp(3.45, 1.35, s) + pointerRef.current.x * 0.24;
    const targetY = THREE.MathUtils.lerp(2.75, 1.55, s) - pointerRef.current.y * 0.1;
    const targetZ = THREE.MathUtils.lerp(4.45, 2.35, s);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, Math.min(1, dt * 4));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, Math.min(1, dt * 4));
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, Math.min(1, dt * 4));

    const lookX = THREE.MathUtils.lerp(-0.15, -0.35, s);
    const lookY = THREE.MathUtils.lerp(0.68, 0.72, s);
    camera.lookAt(lookX, lookY, -0.35);

    if (lampGlowRef.current) {
      lampGlowRef.current.intensity = 1.65 + Math.sin(t * 1.1) * 0.12;
    }
  });

  return (
    <group position={[0, -0.25, 0]}>
      {/* Architectural Diorama Base Plinth */}
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.24, 3.8]} />
        <meshStandardMaterial color="#3c3731" roughness={0.85} />
      </mesh>

      {/* Warm Teak Plank Floor */}
      <mesh position={[0, 0.0, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.06, 3.6]} />
        <meshStandardMaterial map={woodTex} roughness={0.62} />
      </mesh>

      {/* Woven Jute Area Rug */}
      <mesh position={[-0.15, 0.04, 0.15]} receiveShadow>
        <boxGeometry args={[2.6, 0.03, 1.95]} />
        <meshStandardMaterial color="#dfd4c4" roughness={0.95} />
      </mesh>

      {/* Back Limewash Plaster Wall */}
      <mesh position={[0, 1.25, -1.72]} receiveShadow castShadow>
        <boxGeometry args={[4.2, 2.5, 0.16]} />
        <meshStandardMaterial color="#efe8dc" roughness={0.88} />
      </mesh>

      {/* Fluted Teak Accent Panel on Back Wall */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[-1.92 + i * 0.11, 1.25, -1.61]} castShadow>
          <boxGeometry args={[0.055, 2.4, 0.05]} />
          <meshStandardMaterial color="#9b7752" roughness={0.68} />
        </mesh>
      ))}

      {/* Left Architectural Wall with Recessed Daylight Window */}
      <mesh position={[-2.02, 1.25, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.16, 2.5, 3.6]} />
        <meshStandardMaterial color="#e8dfd1" roughness={0.9} />
      </mesh>

      {/* Glowing Tall Window Opening on Left Wall */}
      <mesh position={[-1.92, 1.38, -0.1]}>
        <boxGeometry args={[0.04, 1.56, 1.48]} />
        <meshStandardMaterial
          color="#fff4df"
          emissive="#ffe7bc"
          emissiveIntensity={1.15}
          roughness={0.2}
        />
      </mesh>
      {/* Window Mullion Frame */}
      <mesh position={[-1.89, 1.38, -0.1]}>
        <boxGeometry args={[0.05, 1.58, 0.04]} />
        <meshStandardMaterial color="#51463a" roughness={0.5} />
      </mesh>
      <mesh position={[-1.89, 1.38, -0.1]}>
        <boxGeometry args={[0.05, 0.04, 1.5]} />
        <meshStandardMaterial color="#51463a" roughness={0.5} />
      </mesh>

      {/* Framed Abstract Canvas Art on Back Wall */}
      <group position={[0.25, 1.58, -1.61]}>
        <mesh castShadow>
          <boxGeometry args={[0.96, 1.18, 0.05]} />
          <meshStandardMaterial color="#8b6f47" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[0.84, 1.06]} />
          <meshStandardMaterial map={artTex} roughness={0.85} />
        </mesh>
      </group>

      {/* Low-Profile Linen Sofa */}
      <group position={[0.2, 0.06, -0.82]}>
        {/* Timber plinth base */}
        <mesh position={[0, 0.09, 0]} castShadow>
          <boxGeometry args={[2.16, 0.14, 0.88]} />
          <meshStandardMaterial color="#6e5237" roughness={0.7} />
        </mesh>
        {/* Main seat cushions */}
        <mesh position={[-0.51, 0.28, 0.03]} castShadow receiveShadow>
          <boxGeometry args={[0.98, 0.24, 0.8]} />
          <meshStandardMaterial color="#f2ece1" roughness={0.92} />
        </mesh>
        <mesh position={[0.51, 0.28, 0.03]} castShadow receiveShadow>
          <boxGeometry args={[0.98, 0.24, 0.8]} />
          <meshStandardMaterial color="#f2ece1" roughness={0.92} />
        </mesh>
        {/* Backrest frame */}
        <mesh position={[0, 0.56, -0.32]} castShadow>
          <boxGeometry args={[2.16, 0.56, 0.22]} />
          <meshStandardMaterial color="#e8dfd2" roughness={0.92} />
        </mesh>
        {/* Armrests */}
        <mesh position={[-1.02, 0.42, 0]} castShadow>
          <boxGeometry args={[0.16, 0.44, 0.88]} />
          <meshStandardMaterial color="#e8dfd2" roughness={0.92} />
        </mesh>
        <mesh position={[1.02, 0.42, 0]} castShadow>
          <boxGeometry args={[0.16, 0.44, 0.88]} />
          <meshStandardMaterial color="#e8dfd2" roughness={0.92} />
        </mesh>
        {/* Accent Throw Pillows */}
        <mesh position={[-0.72, 0.52, -0.14]} rotation={[0.18, 0.28, -0.12]} castShadow>
          <boxGeometry args={[0.34, 0.32, 0.1]} />
          <meshStandardMaterial color="#9c6a4a" roughness={0.9} />
        </mesh>
        <mesh position={[0.7, 0.5, -0.14]} rotation={[0.2, -0.25, 0.1]} castShadow>
          <boxGeometry args={[0.3, 0.28, 0.1]} />
          <meshStandardMaterial color="#6e7c6c" roughness={0.9} />
        </mesh>
      </group>

      {/* Low Slatted Travertine & Teak Coffee Table */}
      <group position={[0.2, 0.06, 0.36]}>
        <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.28, 0.07, 0.68]} />
          <meshStandardMaterial color="#e2d9c9" roughness={0.42} />
        </mesh>
        <mesh position={[-0.48, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 0.28, 24]} />
          <meshStandardMaterial color="#7d5c3c" roughness={0.72} />
        </mesh>
        <mesh position={[0.48, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.12, 0.28, 24]} />
          <meshStandardMaterial color="#7d5c3c" roughness={0.72} />
        </mesh>
        {/* Ceramic Vase & Art Book */}
        <mesh position={[0.26, 0.44, -0.05]} castShadow>
          <cylinderGeometry args={[0.06, 0.095, 0.24, 24]} />
          <meshStandardMaterial color="#c9c0b2" roughness={0.5} />
        </mesh>
        <mesh position={[-0.24, 0.335, 0.06]} castShadow>
          <boxGeometry args={[0.32, 0.04, 0.24]} />
          <meshStandardMaterial color="#2f2b26" roughness={0.75} />
        </mesh>
      </group>

      {/* Brushed Brass Arc Floor Lamp */}
      <group position={[1.56, 0.04, -1.05]}>
        <mesh position={[0, 0.04, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.22, 0.07, 24]} />
          <meshStandardMaterial color="#2c2824" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.88, 0]} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 1.66, 12]} />
          <meshStandardMaterial color="#b0915a" metalness={0.86} roughness={0.26} />
        </mesh>
        {/* Warm linen shade */}
        <mesh position={[-0.12, 1.66, 0.08]} castShadow>
          <cylinderGeometry args={[0.14, 0.24, 0.26, 24, 1, true]} />
          <meshStandardMaterial
            color="#f9f0dc"
            emissive="#f7d594"
            emissiveIntensity={0.6}
            side={THREE.DoubleSide}
            roughness={0.8}
          />
        </mesh>
        <pointLight
          ref={lampGlowRef}
          position={[-0.12, 1.56, 0.08]}
          color="#ffdca0"
          intensity={1.65}
          distance={4.5}
          decay={2}
        />
      </group>

      {/* Minimalist Sculptural Potted Olive/Fiddle Leaf Plant */}
      <group position={[-1.42, 0.04, -1.1]}>
        <mesh position={[0, 0.2, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.14, 0.36, 24]} />
          <meshStandardMaterial color="#a88b72" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.026, 0.54, 8]} />
          <meshStandardMaterial color="#5c4732" roughness={0.9} />
        </mesh>
        {[
          [0, 0.92, 0.08, 0.35, 0, -0.15, 0.14, 0.26, 0.04],
          [-0.14, 0.84, 0.05, 0.22, -0.5, 0.55, 0.12, 0.24, 0.04],
          [0.14, 0.86, -0.04, -0.22, 0.4, -0.58, 0.12, 0.24, 0.04],
          [-0.08, 1.0, -0.08, -0.35, -0.2, 0.32, 0.11, 0.22, 0.04],
          [0.09, 1.04, 0.04, 0.28, 0.3, -0.28, 0.11, 0.22, 0.04],
          [0, 1.12, -0.02, 0.1, 0.6, 0.08, 0.1, 0.2, 0.04],
        ].map(([x, y, z, rx, ry, rz, sx, sy, sz], i) => (
          <mesh
            key={i}
            position={[x, y, z]}
            rotation={[rx, ry, rz]}
            scale={[sx, sy, sz]}
            castShadow
          >
            <sphereGeometry args={[1, 14, 10]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#55694b' : '#46583e'}
              roughness={0.82}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function InteriorsRoomScene({ scrollProgress = 0, active = true }) {
  const scrollRef = useRef(scrollProgress);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'demand'}
      shadows
      camera={{ position: [3.45, 2.75, 4.45], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
    >
      <ambientLight intensity={0.45} color="#f5ebdc" />
      <directionalLight
        position={[-4.5, 4.2, 2.2]}
        intensity={2.2}
        color="#ffe8c4"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[4.0, 3.0, 3.0]} intensity={0.65} color="#d6cfc6" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#fff1d6"
          position={[-4, 3, 2]}
          scale={[6, 4, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#ebe5db"
          position={[4, 4, 2]}
          scale={[6, 4, 1]}
          rotation={[0, -Math.PI / 3, 0]}
        />
      </Environment>

      <MiniatureLivingRoom scrollRef={scrollRef} pointerRef={pointerRef} active={active} />

      <ContactShadows
        position={[0, -0.5, 0]}
        opacity={0.48}
        scale={9}
        blur={2.6}
        far={4}
        color="#12100d"
      />
    </Canvas>
  );
}
