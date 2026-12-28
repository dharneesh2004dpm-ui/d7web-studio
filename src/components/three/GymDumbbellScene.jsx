import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/* Procedural diamond knurling texture for steel grip bar */
function createKnurlTextures() {
  const size = 256;
  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;
  const bCtx = bump.getContext('2d');
  bCtx.fillStyle = '#555';
  bCtx.fillRect(0, 0, size, size);

  const step = 16;
  for (let y = -step; y < size + step; y += step) {
    for (let x = -step; x < size + step; x += step) {
      bCtx.fillStyle = '#d4d4d4';
      bCtx.beginPath();
      bCtx.moveTo(x, y - 6);
      bCtx.lineTo(x + 6, y);
      bCtx.lineTo(x, y + 6);
      bCtx.lineTo(x - 6, y);
      bCtx.closePath();
      bCtx.fill();

      bCtx.strokeStyle = '#1b1b1b';
      bCtx.lineWidth = 1.5;
      bCtx.stroke();
    }
  }

  const bumpTex = new THREE.CanvasTexture(bump);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(6, 2);
  return bumpTex;
}

/* Procedural weight plate face decal ("D7 · 20 KG") */
function createPlateCapTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Matte vulcanized rubber dark charcoal base
  ctx.fillStyle = '#1b1b1e';
  ctx.fillRect(0, 0, size, size);

  // Subtle rubber grain
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(Math.random() * size, Math.random() * size, 3, 3);
  }

  // Outer machined bevel ring
  ctx.strokeStyle = '#3c3c42';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(256, 256, 206, 0, Math.PI * 2);
  ctx.stroke();

  // Amber accent arc
  ctx.strokeStyle = '#d99a4e';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(256, 256, 178, -0.7, 0.7);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(256, 256, 178, Math.PI - 0.7, Math.PI + 0.7);
  ctx.stroke();

  // Brand + weight stamp (spaced cleanly clear of center end bolt!)
  ctx.fillStyle = '#d99a4e';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 46px "Oswald", sans-serif';
  ctx.fillText('D7 IRON', 256, 154);

  ctx.fillStyle = '#ecebe6';
  ctx.font = '700 72px "Oswald", sans-serif';
  ctx.fillText('20 KG', 256, 360);

  ctx.fillStyle = '#9a9a9e';
  ctx.font = '600 22px "Inter", sans-serif';
  ctx.fillText('CALIBRATED', 256, 410);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHexPlateGeometry(radius, depth, bevel = 0.08) {
  const shape = new THREE.Shape();
  const sides = 6;
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

function DumbbellRig({ scrollRef, pointerRef, active }) {
  const groupRef = useRef(null);
  const { camera } = useThree();
  const smoothScroll = useRef(0);

  const { knurlTex, plateCapTex, outerHexGeo, innerHexGeo, collarGeo } = useMemo(() => {
    return {
      knurlTex: createKnurlTextures(),
      plateCapTex: createPlateCapTexture(),
      outerHexGeo: createHexPlateGeometry(0.96, 0.36, 0.075),
      innerHexGeo: createHexPlateGeometry(0.84, 0.14, 0.045),
      collarGeo: new THREE.CylinderGeometry(0.24, 0.27, 0.14, 32),
    };
  }, []);

  useEffect(() => {
    return () => {
      knurlTex.dispose();
      plateCapTex.dispose();
      outerHexGeo.dispose();
      innerHexGeo.dispose();
      collarGeo.dispose();
    };
  }, [knurlTex, plateCapTex, outerHexGeo, innerHexGeo, collarGeo]);

  useFrame((state, delta) => {
    if (!active || !groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const targetScroll = scrollRef.current;
    smoothScroll.current = THREE.MathUtils.lerp(smoothScroll.current, targetScroll, Math.min(1, dt * 6));
    const s = smoothScroll.current;

    // Bold diagonal athletic hero angle (rotates dynamically with scroll while keeping both ends balanced)
    groupRef.current.rotation.y = -0.34 + s * Math.PI * 1.15 + pointerRef.current.x * 0.14;
    groupRef.current.rotation.x = 0.22 + Math.sin(t * 0.55) * 0.04 - s * 0.24 + pointerRef.current.y * 0.08;
    groupRef.current.rotation.z = 0.42 + Math.sin(t * 0.4) * 0.03 + s * 0.18;
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.04;

    // Centered-balanced heroic camera framing so both hex heads remain clearly visible & symmetrical
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0.0 + s * 0.45, Math.min(1, dt * 5));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.36 + s * 0.42, Math.min(1, dt * 5));
    camera.lookAt(0, 0, 0);
  });

  const sides = [-1, 1];

  return (
    <group ref={groupRef} scale={1.16} position={[0, 0.02, 0]}>
      {/* Knurled chrome steel handle */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.145, 0.145, 2.38, 36]} />
        <meshStandardMaterial
          color="#c8cdd2"
          metalness={0.94}
          roughness={0.28}
          bumpMap={knurlTex}
          bumpScale={0.024}
        />
      </mesh>

      {/* Center subtle grip ring */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.152, 0.152, 0.045, 36]} />
        <meshStandardMaterial color="#d99a4e" metalness={0.85} roughness={0.22} />
      </mesh>

      {sides.map((dir) => (
        <group key={dir} position={[dir * 1.15, 0, 0]} scale={[dir, 1, 1]}>
          {/* Inner machined steel collar (mirrored cleanly for true left/right symmetry) */}
          <mesh
            position={[-0.16, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            geometry={collarGeo}
            castShadow
          >
            <meshStandardMaterial color="#b4bac0" metalness={0.92} roughness={0.2} />
          </mesh>

          {/* Secondary stepped weight plate */}
          <mesh
            position={[-0.02, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            geometry={innerHexGeo}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#323339" roughness={0.52} metalness={0.38} />
          </mesh>

          {/* Main vulcanized rubber hex head */}
          <mesh
            position={[0.28, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            geometry={outerHexGeo}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#27282e" roughness={0.56} metalness={0.32} />
          </mesh>

          {/* Brushed amber outer rim chamfer ring */}
          <mesh position={[0.525, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.64, 0.026, 16, 48]} />
            <meshStandardMaterial color="#d99a4e" metalness={0.88} roughness={0.26} />
          </mesh>

          {/* Embossed weight plate face decal (positive X flipped cleanly so text reads upright on both sides) */}
          <mesh
            position={[0.54, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[dir < 0 ? -1 : 1, 1, 1]}
          >
            <circleGeometry args={[0.64, 48]} />
            <meshStandardMaterial map={plateCapTex} roughness={0.62} metalness={0.22} side={THREE.DoubleSide} />
          </mesh>

          {/* Recessed chrome end bolt */}
          <mesh
            position={[0.555, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.088, 0.088, 0.03, 6]} />
            <meshStandardMaterial color="#d4d8dc" metalness={0.95} roughness={0.18} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function GymDumbbellScene({ scrollProgress = 0, active = true }) {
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
      camera={{ position: [0.0, 0.36, 5.85], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.18,
      }}
    >
      {/* Low controlled ambient so hard amber rim still dominates */}
      <ambientLight intensity={0.42} color="#dce3ee" />

      {/* Hard Amber Rim Light (signature gym spotlight) */}
      <spotLight
        position={[4.6, 3.6, 3.8]}
        angle={0.52}
        penumbra={0.42}
        intensity={62}
        color="#ebb05b"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      {/* Cool Steel Counter-Rim for crisp hex bevel separation */}
      <directionalLight position={[-5.4, 2.8, 1.4]} intensity={2.6} color="#b4cae6" />

      {/* Crisp overhead bounce */}
      <directionalLight position={[0.4, 5.2, 3.2]} intensity={1.35} color="#fff5e6" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#f4b362"
          position={[5, 3, 2.5]}
          scale={[6.5, 2.2, 1]}
          rotation={[0, -Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#b2cae8"
          position={[-5, 2.2, 1]}
          scale={[8, 2.6, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#f8f6f0"
          position={[0, 6, 1]}
          scale={[5.5, 5.5, 1]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </Environment>

      <DumbbellRig scrollRef={scrollRef} pointerRef={pointerRef} active={active} />

      <ContactShadows
        position={[0, -1.28, 0]}
        opacity={0.62}
        scale={7.2}
        blur={2.1}
        far={2.8}
        color="#050506"
      />
    </Canvas>
  );
}
