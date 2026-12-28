import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/* Procedural kraft paper bag front label decal */
function createBagLabelTexture() {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Warm kraft paper base
  ctx.fillStyle = '#c89e6f';
  ctx.fillRect(0, 0, w, h);

  // Subtle paper fibers
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(84, 56, 28, 0.05)' : 'rgba(255, 240, 214, 0.08)';
    ctx.fillRect(Math.random() * w, Math.random() * h, 8, 2);
  }

  // Printed green supermarket stripe
  ctx.fillStyle = '#1b5e3a';
  ctx.fillRect(72, 165, 368, 172);

  // Yellow accent band
  ctx.fillStyle = '#e9b949';
  ctx.fillRect(72, 315, 368, 22);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = '800 58px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('D7 MART', 256, 244);

  ctx.fillStyle = '#e4f4ea';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('FRESH DAILY GROCERIES', 256, 290);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const DROP_ITEMS = [
  { key: 'milk', targetPos: [-0.34, 0.72, -0.05], delay: 0.0, type: 'carton' },
  { key: 'loaf', targetPos: [0.32, 0.68, -0.1], delay: 0.45, type: 'loaf' },
  { key: 'orange', targetPos: [0.1, 0.66, 0.22], delay: 0.9, type: 'orange' },
  { key: 'apple', targetPos: [-0.14, 0.7, 0.24], delay: 1.35, type: 'apple' },
  { key: 'bottle', targetPos: [0.02, 0.84, -0.22], delay: 1.8, type: 'bottle' },
];

function GroceryBagRig({ scrollRef, pointerRef, active }) {
  const bagRef = useRef(null);
  const itemRefs = useRef([]);
  const startTimeRef = useRef(null);

  const labelTex = useMemo(() => createBagLabelTexture(), []);

  useEffect(() => {
    return () => labelTex.dispose();
  }, [labelTex]);

  useFrame((state, delta) => {
    if (!active || !bagRef.current) return;
    if (startTimeRef.current === null) startTimeRef.current = state.clock.elapsedTime;
    const elapsed = state.clock.elapsedTime - startTimeRef.current;

    // Gentle lively hover + responsive pointer tilt
    bagRef.current.rotation.y =
      -0.28 + Math.sin(elapsed * 0.65) * 0.14 + pointerRef.current.x * 0.18 + scrollRef.current * 0.4;
    bagRef.current.rotation.x = 0.08 + pointerRef.current.y * 0.05;

    // Items gently drop in one by one on entrance with a soft settle bounce
    DROP_ITEMS.forEach((item, idx) => {
      const mesh = itemRefs.current[idx];
      if (!mesh) return;
      const localT = Math.max(0, elapsed - item.delay);
      const dropDuration = 0.65;
      const p = THREE.MathUtils.clamp(localT / dropDuration, 0, 1);
      // Smooth ease-out bounce settle
      const eased = 1 - Math.pow(1 - p, 3);
      const startY = item.targetPos[1] + 0.85;
      const y = THREE.MathUtils.lerp(startY, item.targetPos[1], eased);
      const settle = p < 1 ? 0 : Math.sin((elapsed - item.delay) * 2.2) * 0.015;
      mesh.position.set(item.targetPos[0], y + settle, item.targetPos[2]);
      mesh.visible = localT > 0;
    });
  });

  return (
    <group ref={bagRef} position={[0, -0.38, 0]} scale={0.84}>
      {/* Kraft Paper Grocery Bag Body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.42, 1.48, 0.88]} />
        <meshStandardMaterial color="#c89e6f" roughness={0.86} />
      </mesh>
      {/* Front branded label face */}
      <mesh position={[0, 0.02, 0.445]}>
        <planeGeometry args={[1.38, 1.42]} />
        <meshStandardMaterial map={labelTex} roughness={0.84} />
      </mesh>
      {/* Slight darker inner bag cavity top */}
      <mesh position={[0, 0.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.3, 0.76]} />
        <meshStandardMaterial color="#6e5033" roughness={0.95} />
      </mesh>

      {/* Twisted Kraft Paper Handles */}
      {[-0.44, 0.44].map((z, i) => (
        <mesh key={i} position={[0, 0.86, z * 0.78]} rotation={[0, 0, 0]} castShadow>
          <torusGeometry args={[0.26, 0.032, 10, 24, Math.PI]} />
          <meshStandardMaterial color="#a67c4f" roughness={0.82} />
        </mesh>
      ))}

      {/* Dropping Groceries */}
      {/* Milk Carton */}
      <group ref={(el) => (itemRefs.current[0] = el)}>
        <mesh castShadow>
          <boxGeometry args={[0.36, 0.56, 0.34]} />
          <meshStandardMaterial color="#f6faf7" roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.04, 0.175]}>
          <planeGeometry args={[0.3, 0.24]} />
          <meshStandardMaterial color="#1b5e3a" roughness={0.5} />
        </mesh>
      </group>

      {/* Artisan Bread Loaf */}
      <group ref={(el) => (itemRefs.current[1] = el)} rotation={[0, 0.2, -0.18]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.68, 16]} />
          <meshStandardMaterial color="#c98e46" roughness={0.78} />
        </mesh>
      </group>

      {/* Fresh Orange */}
      <mesh ref={(el) => (itemRefs.current[2] = el)} castShadow>
        <sphereGeometry args={[0.19, 18, 16]} />
        <meshStandardMaterial color="#e87f24" roughness={0.52} />
      </mesh>

      {/* Crisp Green Apple */}
      <mesh ref={(el) => (itemRefs.current[3] = el)} castShadow>
        <sphereGeometry args={[0.17, 18, 16]} />
        <meshStandardMaterial color="#69a841" roughness={0.42} />
      </mesh>

      {/* Cold-Pressed Oil Bottle */}
      <group ref={(el) => (itemRefs.current[4] = el)}>
        <mesh castShadow>
          <cylinderGeometry args={[0.12, 0.13, 0.62, 18]} />
          <meshStandardMaterial color="#c7a03c" roughness={0.28} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.36, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 0.12, 14]} />
          <meshStandardMaterial color="#1b5e3a" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

export default function MartBagScene({ scrollProgress = 0, active = true }) {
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
      camera={{ position: [0.15, 1.25, 4.35], fov: 35 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
    >
      <ambientLight intensity={0.85} color="#f8fbf8" />
      <directionalLight
        position={[3.8, 5.2, 3.8]}
        intensity={1.7}
        color="#fff6e0"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-3.6, 2.2, 2.0]} intensity={0.7} color="#dff0e6" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ffffff"
          position={[4, 4, 3]}
          scale={[6, 4, 1]}
          rotation={[0, -Math.PI / 4, 0]}
        />
      </Environment>

      <GroceryBagRig scrollRef={scrollRef} pointerRef={pointerRef} active={active} />

      <ContactShadows
        position={[0, -1.1, 0]}
        opacity={0.26}
        scale={5.2}
        blur={2.4}
        far={2.4}
        color="#1b5e3a"
      />
    </Canvas>
  );
}
