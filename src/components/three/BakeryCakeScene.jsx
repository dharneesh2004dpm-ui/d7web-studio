import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/* Procedural berry/macaron frosting drizzle top texture */
function createFrostingTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Whipped ivory buttercream gradient
  const grad = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
  grad.addColorStop(0, '#fffdf8');
  grad.addColorStop(0.72, '#f7ebda');
  grad.addColorStop(1, '#ebd7bd');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle decorative piping rosette ring
  ctx.strokeStyle = 'rgba(184, 107, 53, 0.25)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(256, 256, 178, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function LayeredCakeRig({ scrollRef, pointerRef, active }) {
  const groupRef = useRef(null);
  const standRef = useRef(null);
  const baseLayerRef = useRef(null);
  const midLayerRef = useRef(null);
  const topLayerRef = useRef(null);
  const crownRef = useRef(null);
  const { camera } = useThree();
  const smoothScroll = useRef(0);

  const frostingTex = useMemo(() => createFrostingTexture(), []);

  useEffect(() => {
    return () => frostingTex.dispose();
  }, [frostingTex]);

  useFrame((state, delta) => {
    if (!active || !groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollRef.current,
      Math.min(1, dt * 4.5)
    );
    const s = smoothScroll.current;

    // Gentle floating bakery display turntable spin
    groupRef.current.rotation.y = t * 0.22 + pointerRef.current.x * 0.22 + s * 0.8;
    groupRef.current.rotation.x = 0.08 + pointerRef.current.y * 0.06;

    // Gentle resting separation that expands cleanly inside frame on scroll
    const sep = 0.06 + s * 0.46 + Math.sin(t * 1.1) * 0.02;
    if (standRef.current) standRef.current.position.y = -0.84;
    if (baseLayerRef.current) baseLayerRef.current.position.y = -0.46;
    if (midLayerRef.current) midLayerRef.current.position.y = -0.02 + sep * 0.48;
    if (topLayerRef.current) topLayerRef.current.position.y = 0.36 + sep * 0.96;
    if (crownRef.current) crownRef.current.position.y = 0.62 + sep * 1.24;

    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.4 + s * 0.25, Math.min(1, dt * 4));
    camera.lookAt(0, 0.02 + s * 0.16, 0);
  });

  const rosetteAngles = useMemo(
    () => Array.from({ length: 10 }, (_, i) => (i / 10) * Math.PI * 2),
    []
  );

  return (
    <group ref={groupRef} scale={0.94}>
      {/* Ceramic Pedestal Cake Stand */}
      <group ref={standRef} position={[0, -0.82, 0]}>
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <cylinderGeometry args={[1.55, 1.48, 0.08, 48]} />
          <meshStandardMaterial color="#f6efe4" roughness={0.28} metalness={0.04} />
        </mesh>
        <mesh position={[0, -0.14, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.34, 0.46, 32]} />
          <meshStandardMaterial color="#ede3d4" roughness={0.32} />
        </mesh>
        <mesh position={[0, -0.39, 0]} receiveShadow>
          <cylinderGeometry args={[0.72, 0.78, 0.08, 36]} />
          <meshStandardMaterial color="#e6dac8" roughness={0.35} />
        </mesh>
      </group>

      {/* Bottom Tier — Rich Dark Cocoa Sponge + Ganache Rim */}
      <group ref={baseLayerRef}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1.18, 1.2, 0.46, 48]} />
          <meshStandardMaterial color="#4c2c1d" roughness={0.78} />
        </mesh>
        {/* Buttercream filling top face */}
        <mesh position={[0, 0.235, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.17, 48]} />
          <meshStandardMaterial map={frostingTex} roughness={0.55} />
        </mesh>
        {/* Cream drip band */}
        <mesh position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.17, 0.048, 12, 48]} />
          <meshStandardMaterial color="#f8efe2" roughness={0.5} />
        </mesh>
      </group>

      {/* Middle Tier — Warm Caramel Cream & Roasted Sponge */}
      <group ref={midLayerRef}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.98, 1.0, 0.38, 48]} />
          <meshStandardMaterial color="#c48a52" roughness={0.68} />
        </mesh>
        {/* Cream filling cushion */}
        <mesh position={[0, 0.195, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.97, 48]} />
          <meshStandardMaterial color="#fff8ee" roughness={0.5} />
        </mesh>
        {/* Dark chocolate ganache ring */}
        <mesh position={[0, -0.175, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.99, 0.04, 12, 48]} />
          <meshStandardMaterial color="#3c2216" roughness={0.28} metalness={0.05} />
        </mesh>
      </group>

      {/* Top Tier — Whipped Vanilla Cream Glaze */}
      <group ref={topLayerRef}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.78, 0.8, 0.34, 48]} />
          <meshStandardMaterial color="#fbf3e7" roughness={0.44} />
        </mesh>
        {/* Glossy burnt-caramel glaze cap */}
        <mesh position={[0, 0.175, 0]}>
          <cylinderGeometry args={[0.76, 0.78, 0.045, 48]} />
          <meshStandardMaterial color="#a85b2a" roughness={0.22} metalness={0.08} />
        </mesh>
      </group>

      {/* Artisan Patisserie Crown — Macaron Discs, Chocolate Shards & Gold Leaf */}
      <group ref={crownRef}>
        {rosetteAngles.map((a, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(a) * 0.56, 0.04, Math.sin(a) * 0.56]}
            scale={[1, 0.62, 1]}
            castShadow
          >
            <torusGeometry args={[0.068, 0.036, 12, 20]} />
            <meshStandardMaterial color="#fff7ea" roughness={0.5} />
          </mesh>
        ))}
        {/* Standing dark chocolate patisserie shards */}
        {[
          [-0.14, 0.14, 0.02, 0.18, 0.4, -0.22],
          [0.08, 0.16, -0.06, -0.14, -0.5, 0.24],
          [0.02, 0.12, 0.14, 0.22, 0.1, 0.1],
        ].map(([x, y, z, rx, ry, rz], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[rx, ry, rz]} castShadow>
            <boxGeometry args={[0.26, 0.24, 0.022]} />
            <meshStandardMaterial color={i === 1 ? '#3b2114' : '#4a2a19'} roughness={0.28} metalness={0.08} />
          </mesh>
        ))}
        {/* Warm cocoa macaron accent */}
        <mesh position={[-0.26, 0.09, -0.18]} rotation={[0.18, 0.4, 0.25]} castShadow>
          <cylinderGeometry args={[0.11, 0.11, 0.075, 24]} />
          <meshStandardMaterial color="#b86b35" roughness={0.48} />
        </mesh>
        {/* Subtle gold leaf fleck */}
        <mesh position={[0.26, 0.08, 0.16]} rotation={[0, 0.8, 0]}>
          <octahedronGeometry args={[0.045, 0]} />
          <meshStandardMaterial color="#d4a94d" metalness={0.85} roughness={0.22} />
        </mesh>
      </group>
    </group>
  );
}

export default function BakeryCakeScene({ scrollProgress = 0, active = true }) {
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
      camera={{ position: [0.35, 1.4, 5.25], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
      }}
    >
      {/* Warm golden oven-fresh morning light */}
      <ambientLight intensity={0.78} color="#fff7ec" />
      <directionalLight
        position={[4.2, 5.2, 3.8]}
        intensity={1.9}
        color="#ffe6bd"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-3.8, 2.4, 2.0]} intensity={0.75} color="#f5e1c8" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#fff1d1"
          position={[4, 4, 3]}
          scale={[6, 4, 1]}
          rotation={[0, -Math.PI / 4, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#f7e3c6"
          position={[-4, 3, 2]}
          scale={[5, 5, 1]}
          rotation={[0, Math.PI / 4, 0]}
        />
      </Environment>

      <LayeredCakeRig scrollRef={scrollRef} pointerRef={pointerRef} active={active} />

      <ContactShadows
        position={[0, -1.24, 0]}
        opacity={0.32}
        scale={5.8}
        blur={2.4}
        far={2.6}
        color="#3b2418"
      />
    </Canvas>
  );
}
