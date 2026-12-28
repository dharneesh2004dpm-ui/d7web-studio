import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/* Procedural CanvasTexture: Organic specialty barista latte art tulip heart */
function createLatteArtTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Rich warm golden crema base
  const grad = ctx.createRadialGradient(256, 256, 24, 256, 256, 256);
  grad.addColorStop(0, '#a86f3e');
  grad.addColorStop(0.68, '#875329');
  grad.addColorStop(1, '#5d371a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric crema micro-variation
  ctx.strokeStyle = 'rgba(246, 232, 210, 0.08)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(256, 256, 210, 0, Math.PI * 2);
  ctx.stroke();

  // Wide lush wrapped tulip base crescent
  ctx.fillStyle = '#f8f2e7';
  ctx.save();
  ctx.translate(256, 256);

  // Outer soft crema-kissed wide petal
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.bezierCurveTo(-150, 96, -184, -30, -104, -56);
  ctx.bezierCurveTo(-52, -74, -22, -26, 0, 26);
  ctx.bezierCurveTo(22, -26, 52, -74, 104, -56);
  ctx.bezierCurveTo(184, -30, 150, 96, 0, 128);
  ctx.fill();

  // Inner espresso contour crescent separating tier 1 & tier 2
  ctx.fillStyle = '#8b562c';
  ctx.beginPath();
  ctx.moveTo(0, 74);
  ctx.bezierCurveTo(-104, 48, -124, -44, -68, -64);
  ctx.bezierCurveTo(-30, -76, -14, -42, 0, 2);
  ctx.bezierCurveTo(14, -42, 30, -76, 68, -64);
  ctx.bezierCurveTo(124, -44, 104, 48, 0, 74);
  ctx.fill();

  // Middle lush milk tulip heart
  ctx.fillStyle = '#fbf6ed';
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.bezierCurveTo(-86, 30, -108, -58, -54, -84);
  ctx.bezierCurveTo(-22, -98, -8, -66, 0, -28);
  ctx.bezierCurveTo(8, -66, 22, -98, 54, -84);
  ctx.bezierCurveTo(108, -58, 86, 30, 0, 56);
  ctx.fill();

  // Inner espresso pocket
  ctx.fillStyle = '#925b30';
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-48, -12, -56, -78, -28, -94);
  ctx.bezierCurveTo(-10, -102, -4, -76, 0, -56);
  ctx.bezierCurveTo(4, -76, 10, -102, 28, -94);
  ctx.bezierCurveTo(56, -78, 48, -12, 0, 8);
  ctx.fill();

  // Top floating poured milk dot/heart
  ctx.fillStyle = '#fffcf5';
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(-38, -42, -44, -102, -16, -112);
  ctx.bezierCurveTo(-4, -116, 0, -100, 0, -90);
  ctx.bezierCurveTo(0, -100, 4, -116, 16, -112);
  ctx.bezierCurveTo(44, -102, 38, -42, 0, -18);
  ctx.fill();

  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Smooth curling 3D steam ribbon geometry (zero boxy sprite edges on light paper!) */
function createSteamCurlGeometry(offsetX, offsetZ, height, amp) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(offsetX, 0, offsetZ),
    new THREE.Vector3(offsetX + amp, height * 0.28, offsetZ + 0.04),
    new THREE.Vector3(offsetX - amp * 0.9, height * 0.58, offsetZ - 0.03),
    new THREE.Vector3(offsetX + amp * 0.7, height * 0.85, offsetZ + 0.02),
    new THREE.Vector3(offsetX - amp * 0.35, height, offsetZ),
  ]);
  return new THREE.TubeGeometry(curve, 28, 0.024, 8, false);
}

/* Procedural roasted coffee bean texture with subtle center crease */
function createBeanTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#3b2416';
  ctx.fillRect(0, 0, size, size);

  // Organic roast mottling
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(84,52,32,0.28)' : 'rgba(28,16,10,0.32)';
    ctx.beginPath();
    ctx.arc(Math.random() * size, Math.random() * size, 8 + Math.random() * 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dark S-curve bean seam down center
  ctx.strokeStyle = '#180d07';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(size / 2, 22);
  ctx.bezierCurveTo(size / 2 + 22, 90, size / 2 - 22, 166, size / 2, size - 22);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Ceramic cup body (LatheGeometry with tapered warm wall & rounded lip) */
function createCupGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.56, 0.0),
    new THREE.Vector2(0.62, 0.06),
    new THREE.Vector2(0.68, 0.24),
    new THREE.Vector2(0.84, 0.85),
    new THREE.Vector2(0.92, 1.18),
    new THREE.Vector2(0.92, 1.24),
    new THREE.Vector2(0.86, 1.25),
    new THREE.Vector2(0.82, 1.18),
    new THREE.Vector2(0.75, 0.86),
    new THREE.Vector2(0.56, 0.16),
    new THREE.Vector2(0.0, 0.12),
  ];
  return new THREE.LatheGeometry(pts, 56);
}

/* Curved porcelain saucer */
function createSaucerGeometry() {
  const pts = [
    new THREE.Vector2(0.0, -0.06),
    new THREE.Vector2(0.66, -0.06),
    new THREE.Vector2(0.88, -0.01),
    new THREE.Vector2(1.24, 0.12),
    new THREE.Vector2(1.32, 0.17),
    new THREE.Vector2(1.3, 0.22),
    new THREE.Vector2(1.22, 0.19),
    new THREE.Vector2(0.82, 0.04),
    new THREE.Vector2(0.58, 0.01),
    new THREE.Vector2(0.0, 0.01),
  ];
  return new THREE.LatheGeometry(pts, 56);
}

/* Graceful ear handle */
function createHandleGeometry() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.84, 0.99, 0),
    new THREE.Vector3(1.18, 1.0, 0),
    new THREE.Vector3(1.28, 0.72, 0),
    new THREE.Vector3(1.13, 0.42, 0),
    new THREE.Vector3(0.73, 0.36, 0),
  ]);
  return new THREE.TubeGeometry(curve, 32, 0.075, 16, false);
}

const BEAN_SEEDS = [
  { base: [-1.45, 0.55, 0.65], drift: [-0.85, 0.95, 0.45], rot: [0.4, 0.8, 0.3], speed: 0.7 },
  { base: [1.55, 0.72, 0.25], drift: [0.95, 1.15, 0.35], rot: [1.1, 0.3, 0.8], speed: 0.55 },
  { base: [-1.1, 1.45, -0.4], drift: [-0.65, 1.25, -0.35], rot: [0.2, 1.5, 0.6], speed: 0.65 },
  { base: [1.18, 1.72, -0.25], drift: [0.72, 1.35, -0.2], rot: [1.4, 0.6, 0.2], speed: 0.6 },
  { base: [-1.52, -0.05, -0.25], drift: [-0.9, 0.45, 0.5], rot: [0.8, 0.4, 1.2], speed: 0.5 },
  { base: [1.42, -0.04, 0.72], drift: [0.65, 0.35, 0.6], rot: [0.5, 1.2, 0.4], speed: 0.45 },
  { base: [0.15, 1.95, -0.75], drift: [0.25, 1.05, -0.6], rot: [0.9, 0.9, 0.5], speed: 0.72 },
  { base: [-0.45, 2.15, 0.3], drift: [-0.5, 0.95, 0.5], rot: [1.2, 0.5, 1.1], speed: 0.62 },
];

const STEAM_CURLS = [
  { ox: -0.28, oz: 0.04, h: 1.05, amp: 0.11, phase: 0.0 },
  { ox: 0.02, oz: -0.08, h: 1.32, amp: 0.13, phase: 1.9 },
  { ox: 0.3, oz: 0.06, h: 0.96, amp: 0.1, phase: 3.7 },
];

function MorningCupScene({ scrollProgressRef }) {
  const groupRef = useRef();
  const beanRefs = useRef([]);
  const steamRefs = useRef([]);
  const smoothedProgress = useRef(0);
  const { size } = useThree();

  const assets = useMemo(() => {
    return {
      latteMap: createLatteArtTexture(),
      beanMap: createBeanTexture(),
      cupGeo: createCupGeometry(),
      saucerGeo: createSaucerGeometry(),
      handleGeo: createHandleGeometry(),
      curlGeos: STEAM_CURLS.map((c) => createSteamCurlGeometry(c.ox, c.oz, c.h, c.amp)),
    };
  }, []);

  useEffect(() => {
    return () => {
      assets.latteMap.dispose();
      assets.beanMap.dispose();
      assets.cupGeo.dispose();
      assets.saucerGeo.dispose();
      assets.handleGeo.dispose();
      assets.curlGeos.forEach((g) => g.dispose());
    };
  }, [assets]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const target = THREE.MathUtils.clamp(scrollProgressRef.current || 0, 0, 1);
    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      target,
      1 - Math.exp(-dt * 4.5)
    );
    const p = smoothedProgress.current;

    const isNarrow = size.width < 520;
    if (groupRef.current) {
      groupRef.current.scale.setScalar(isNarrow ? 0.84 : 1.02);
      // Quiet window perspective — slow gentle morning breathing, zero aggressive spin
      groupRef.current.rotation.y = -0.35 + Math.sin(t * 0.28) * 0.12 + p * 0.22;
      groupRef.current.rotation.x = 0.24 + Math.sin(t * 0.22) * 0.025 + p * 0.08;
      groupRef.current.position.y = -0.62 + Math.sin(t * 0.55) * 0.025;
    }

    // Drifting roasted coffee beans responding gracefully to scroll
    BEAN_SEEDS.forEach((seed, idx) => {
      const mesh = beanRefs.current[idx];
      if (!mesh) return;
      mesh.position.x =
        seed.base[0] + seed.drift[0] * p + Math.sin(t * seed.speed + idx) * 0.08;
      mesh.position.y =
        seed.base[1] + seed.drift[1] * p + Math.cos(t * seed.speed * 0.9 + idx) * 0.09;
      mesh.position.z =
        seed.base[2] + seed.drift[2] * p + Math.sin(t * 0.4 + idx) * 0.06;

      mesh.rotation.x = seed.rot[0] + t * 0.22 + p * 1.1;
      mesh.rotation.y = seed.rot[1] + t * 0.28 + p * 1.4;
      mesh.rotation.z = seed.rot[2] + p * 0.6;
    });

    // Graceful translucent curling steam ribbons rising above rim
    STEAM_CURLS.forEach((curl, idx) => {
      const mesh = steamRefs.current[idx];
      if (!mesh) return;
      const cycle = (t * 0.22 + curl.phase * 0.18) % 1;
      mesh.position.y = 1.2 + cycle * 0.55;
      mesh.position.x = Math.sin(t * 0.9 + curl.phase) * 0.05;
      mesh.rotation.y = Math.sin(t * 0.45 + curl.phase) * 0.28;
      mesh.material.opacity = Math.sin(cycle * Math.PI) * 0.42;
      const s = 0.8 + cycle * 0.35;
      mesh.scale.set(s, s, s);
    });
  });

  return (
    <group ref={groupRef}>
      {/* Porcelain Saucer */}
      <mesh geometry={assets.saucerGeo} position={[0, -0.02, 0]} receiveShadow>
        <meshPhysicalMaterial
          color="#efe7da"
          roughness={0.28}
          metalness={0.02}
          clearcoat={0.55}
          clearcoatRoughness={0.22}
        />
      </mesh>
      {/* Subtle terracotta rim stripe on saucer */}
      <mesh position={[0, 0.195, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.29, 0.012, 10, 64]} />
        <meshStandardMaterial color="#9c4a33" roughness={0.4} metalness={0.05} />
      </mesh>

      {/* Ceramic Cup Body */}
      <mesh geometry={assets.cupGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#f4ece0"
          roughness={0.32}
          metalness={0.02}
          clearcoat={0.6}
          clearcoatRoughness={0.25}
        />
      </mesh>

      {/* Subtle terracotta band on outer cup base */}
      <mesh position={[0, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.635, 0.011, 10, 48]} />
        <meshStandardMaterial color="#9c4a33" roughness={0.45} metalness={0.04} />
      </mesh>

      {/* Ear Handle */}
      <mesh geometry={assets.handleGeo} castShadow>
        <meshPhysicalMaterial
          color="#f0e7d8"
          roughness={0.32}
          clearcoat={0.55}
          clearcoatRoughness={0.24}
        />
      </mesh>

      {/* Latte Art Crema Disc */}
      <mesh position={[0, 1.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.81, 48]} />
        <meshStandardMaterial map={assets.latteMap} roughness={0.36} metalness={0.02} />
      </mesh>

      {/* Soft, delicate translucent rising steam wisps */}
      {assets.curlGeos.map((geo, idx) => (
        <mesh
          key={`curl-${idx}`}
          geometry={geo}
          ref={(el) => {
            steamRefs.current[idx] = el;
          }}
          position={[0, 1.24, 0]}
          scale={[0.85, 1, 0.85]}
        >
          <meshStandardMaterial
            color="#d8c8b8"
            transparent
            opacity={0.13}
            roughness={1}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Drifting Roasted Coffee Beans */}
      {BEAN_SEEDS.map((seed, idx) => (
        <mesh
          key={`bean-${idx}`}
          ref={(el) => {
            beanRefs.current[idx] = el;
          }}
          position={seed.base}
          scale={[0.11, 0.085, 0.15]}
          castShadow
        >
          <sphereGeometry args={[1, 20, 16]} />
          <meshStandardMaterial map={assets.beanMap} roughness={0.48} metalness={0.08} />
        </mesh>
      ))}
    </group>
  );
}

export default function CafeCupScene({ scrollProgressRef, active = true, onError }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0.15, 2.05, 5.2], fov: 36, near: 0.1, far: 30 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (e) => {
            e.preventDefault();
            onError?.();
          },
          false
        );
      }}
      className="h-full w-full"
    >
      {/* Soft warm morning window light */}
      <hemisphereLight args={['#fff6e6', '#cbb69d', 0.9]} />
      <directionalLight position={[4.5, 6.2, 3.8]} intensity={2.4} color="#fff1d8" />
      <directionalLight position={[-4.0, 2.4, 2.5]} intensity={0.75} color="#eadfce" />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[5, 4, 2]}
          rotation={[0, -Math.PI / 2.2, 0]}
          scale={[6, 5, 1]}
          color="#fff4de"
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[-4, 5, 3]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[8, 4, 1]}
          color="#f7efe3"
        />
      </Environment>

      <MorningCupScene scrollProgressRef={scrollProgressRef} />
      <ContactShadows
        position={[0, -0.7, 0]}
        opacity={0.34}
        scale={6}
        blur={2.4}
        far={2.8}
        color="#3d2618"
      />
    </Canvas>
  );
}
