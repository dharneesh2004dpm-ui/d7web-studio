import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/* Procedural cream paper page texture with subtle printed lines & gold emblem */
function createPageTexture(side = 'left') {
  const w = 512;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Warm archival rag paper gradient
  const grad = ctx.createLinearGradient(side === 'left' ? w : 0, 0, side === 'left' ? 0 : w, 0);
  grad.addColorStop(0, '#dfd8c7'); // spine shadow crease
  grad.addColorStop(0.14, '#f6f1e4');
  grad.addColorStop(1, '#fcfaf3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Thin ruled gold header line
  ctx.strokeStyle = '#b59451';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(56, 78);
  ctx.lineTo(w - 56, 78);
  ctx.stroke();

  // Chapter label
  ctx.fillStyle = '#0f223d';
  ctx.font = '700 24px Georgia, serif';
  ctx.fillText(side === 'left' ? 'MODULE I · FOUNDATIONS' : 'MODULE II · PRACTICE', 58, 118);

  // Neat typographic body lines (stylized printed book spread)
  ctx.fillStyle = 'rgba(15, 34, 61, 0.24)';
  for (let y = 166; y < 536; y += 28) {
    const lineW = (y % 112 === 0) ? w - 190 : w - 116;
    ctx.fillRect(58, y, lineW, 5);
  }

  // Page numeral
  ctx.fillStyle = '#b59451';
  ctx.font = '600 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(side === 'left' ? '01' : '02', w / 2, h - 38);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Gently curved turning paper leaf geometry */
function createCurvedPageGeometry(width = 1.48, height = 2.02) {
  const geo = new THREE.PlaneGeometry(width, height, 18, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i); // -w/2 to +w/2
    const u = (x + width / 2) / width; // 0 at spine edge -> 1 at outer edge
    const arch = Math.sin(u * Math.PI) * 0.06;
    pos.setZ(i, arch);
  }
  // Shift pivot to left spine edge (x = 0)
  geo.translate(width / 2, 0, 0);
  geo.computeVertexNormals();
  return geo;
}

function AcademicBookRig({ scrollRef, pointerRef, active }) {
  const bookRef = useRef(null);
  const turnPage1Ref = useRef(null);
  const turnPage2Ref = useRef(null);
  const icon1Ref = useRef(null);
  const icon2Ref = useRef(null);
  const icon3Ref = useRef(null);
  const icon4Ref = useRef(null);
  const { camera } = useThree();
  const smoothScroll = useRef(0);

  const { leftTex, rightTex, turnGeo } = useMemo(() => {
    return {
      leftTex: createPageTexture('left'),
      rightTex: createPageTexture('right'),
      turnGeo: createCurvedPageGeometry(1.42, 1.94),
    };
  }, []);

  useEffect(() => {
    return () => {
      leftTex.dispose();
      rightTex.dispose();
      turnGeo.dispose();
    };
  }, [leftTex, rightTex, turnGeo]);

  useFrame((state, delta) => {
    if (!active || !bookRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollRef.current,
      Math.min(1, dt * 4.5)
    );
    const s = smoothScroll.current;

    // Elevated scholarly reading angle tilting open pages directly TOWARD the viewer!
    bookRef.current.rotation.x = 0.36 - s * 0.14 + pointerRef.current.y * 0.05;
    bookRef.current.rotation.y = -0.18 + s * 0.28 + pointerRef.current.x * 0.12;
    bookRef.current.rotation.z = 0.03;
    bookRef.current.position.y = -0.34 + Math.sin(t * 0.65) * 0.03;

    // Curved crisp pages turn gracefully from right stack over to left on scroll
    if (turnPage1Ref.current) {
      const p1 = THREE.MathUtils.clamp(0.14 + s * 0.9 + Math.sin(t * 0.65) * 0.06, 0.06, 0.88);
      turnPage1Ref.current.rotation.y = -p1 * Math.PI * 0.86;
    }
    if (turnPage2Ref.current) {
      const p2 = THREE.MathUtils.clamp(0.05 + s * 0.6 + Math.sin(t * 0.5 + 1) * 0.04, 0.03, 0.72);
      turnPage2Ref.current.rotation.y = -p2 * Math.PI * 0.7;
    }

    // Stylized geometric knowledge icons lift cleanly out of the open spread (zero frame clipping!)
    const liftBase = 0.42 + s * 0.36;
    if (icon1Ref.current) {
      icon1Ref.current.position.y = liftBase + Math.sin(t * 1.1) * 0.05;
      icon1Ref.current.rotation.y = t * 0.45;
    }
    if (icon2Ref.current) {
      icon2Ref.current.position.y = liftBase + 0.12 + Math.sin(t * 0.95 + 1.4) * 0.05;
      icon2Ref.current.rotation.y = -t * 0.35;
    }
    if (icon3Ref.current) {
      icon3Ref.current.position.y = liftBase + 0.04 + Math.sin(t * 1.2 + 2.5) * 0.04;
      icon3Ref.current.rotation.z = Math.sin(t * 0.8) * 0.1;
    }
    if (icon4Ref.current) {
      icon4Ref.current.position.y = liftBase + 0.22 + Math.sin(t * 0.85 + 0.7) * 0.05;
      icon4Ref.current.rotation.y = t * 0.55;
      icon4Ref.current.rotation.x = Math.sin(t * 0.6) * 0.18;
    }

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.15 - s * 0.25, Math.min(1, dt * 4));
    camera.lookAt(0, 0.02, 0);
  });

  return (
    <group ref={bookRef} scale={0.94}>
      {/* Navy cloth hardcover — left board */}
      <mesh position={[-0.82, -0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.64, 0.09, 2.24]} />
        <meshStandardMaterial color="#0f223d" roughness={0.62} metalness={0.14} />
      </mesh>
      {/* Navy cloth hardcover — right board */}
      <mesh position={[0.82, -0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.64, 0.09, 2.24]} />
        <meshStandardMaterial color="#0f223d" roughness={0.62} metalness={0.14} />
      </mesh>
      {/* Gold foil spine bridge */}
      <mesh position={[0, -0.12, 0]} castShadow>
        <boxGeometry args={[0.24, 0.12, 2.26]} />
        <meshStandardMaterial color="#b59451" roughness={0.28} metalness={0.82} />
      </mesh>

      {/* Cream page block — left */}
      <mesh position={[-0.78, 0.01, 0]} receiveShadow>
        <boxGeometry args={[1.48, 0.14, 2.02]} />
        <meshStandardMaterial color="#ece5d5" roughness={0.84} />
      </mesh>
      {/* Left printed spread face */}
      <mesh position={[-0.78, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.48, 2.02]} />
        <meshStandardMaterial map={leftTex} roughness={0.78} />
      </mesh>

      {/* Cream page block — right */}
      <mesh position={[0.78, 0.01, 0]} receiveShadow>
        <boxGeometry args={[1.48, 0.14, 2.02]} />
        <meshStandardMaterial color="#ece5d5" roughness={0.84} />
      </mesh>
      {/* Right printed spread face */}
      <mesh position={[0.78, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.48, 2.02]} />
        <meshStandardMaterial map={rightTex} roughness={0.78} />
      </mesh>

      {/* Crimson silk bookmark ribbon */}
      <mesh position={[0, 0.08, 0.88]}>
        <boxGeometry args={[0.075, 0.015, 0.72]} />
        <meshStandardMaterial color="#9c3c36" roughness={0.7} />
      </mesh>

      {/* Animated Turning Curved Page 1 */}
      <group ref={turnPage1Ref} position={[0, 0.095, 0]} rotation={[0, 0, 0]}>
        <mesh geometry={turnGeo} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <meshStandardMaterial
            map={rightTex}
            side={THREE.DoubleSide}
            roughness={0.76}
          />
        </mesh>
      </group>

      {/* Animated Turning Curved Page 2 */}
      <group ref={turnPage2Ref} position={[0, 0.1, 0]} rotation={[0, 0, 0]}>
        <mesh geometry={turnGeo} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <meshStandardMaterial
            map={leftTex}
            side={THREE.DoubleSide}
            roughness={0.76}
          />
        </mesh>
      </group>

      {/* Recognisable Item 1 — Ascending 3-Bar Chart on thin baseplate */}
      <group ref={icon1Ref} position={[0.88, 0.52, -0.32]} scale={1.15}>
        {/* Baseplate */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.56, 0.04, 0.2]} />
          <meshStandardMaterial color="#0f223d" roughness={0.45} />
        </mesh>
        <mesh position={[-0.17, 0.13, 0]} castShadow>
          <boxGeometry args={[0.12, 0.24, 0.12]} />
          <meshStandardMaterial color="#b59451" metalness={0.62} roughness={0.32} />
        </mesh>
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.12, 0.42, 0.12]} />
          <meshStandardMaterial color="#0f223d" metalness={0.35} roughness={0.38} />
        </mesh>
        <mesh position={[0.17, 0.32, 0]} castShadow>
          <boxGeometry args={[0.12, 0.62, 0.12]} />
          <meshStandardMaterial color="#c9a556" metalness={0.75} roughness={0.25} />
        </mesh>
      </group>

      {/* Recognisable Item 2 — Graduation Cap with Hanging Gold Tassel */}
      <group ref={icon2Ref} position={[-0.88, 0.68, -0.22]} rotation={[0.12, 0.25, -0.08]} scale={1.18}>
        {/* Square Mortarboard */}
        <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
          <boxGeometry args={[0.54, 0.04, 0.54]} />
          <meshStandardMaterial color="#0f223d" roughness={0.48} metalness={0.24} />
        </mesh>
        {/* Top center gold button */}
        <mesh position={[0, 0.032, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.025, 16]} />
          <meshStandardMaterial color="#d4b059" metalness={0.85} roughness={0.22} />
        </mesh>
        {/* Rounded skullcap */}
        <mesh position={[0, -0.1, 0]} castShadow>
          <cylinderGeometry args={[0.17, 0.2, 0.17, 28]} />
          <meshStandardMaterial color="#183358" roughness={0.55} />
        </mesh>
        {/* Gold cord running across mortarboard to corner */}
        <mesh position={[0.14, 0.028, 0.08]} rotation={[0, -0.52, Math.PI / 2]}>
          <cylinderGeometry args={[0.011, 0.011, 0.32, 8]} />
          <meshStandardMaterial color="#d4b059" metalness={0.82} roughness={0.25} />
        </mesh>
        {/* Hanging tassel drop */}
        <mesh position={[0.27, -0.11, 0.16]}>
          <cylinderGeometry args={[0.011, 0.011, 0.26, 8]} />
          <meshStandardMaterial color="#d4b059" metalness={0.82} roughness={0.25} />
        </mesh>
        <mesh position={[0.27, -0.25, 0.16]}>
          <coneGeometry args={[0.04, 0.1, 12]} />
          <meshStandardMaterial color="#e0be66" metalness={0.78} roughness={0.28} />
        </mesh>
      </group>

      {/* Recognisable Item 3 — Rolled Diploma Certificate with Crimson Ribbon */}
      <group ref={icon3Ref} position={[0.24, 0.56, 0.42]} rotation={[0.1, -0.45, Math.PI / 2]} scale={1.15}>
        <mesh castShadow>
          <cylinderGeometry args={[0.09, 0.09, 0.72, 24]} />
          <meshStandardMaterial color="#f8f2e4" roughness={0.62} />
        </mesh>
        {/* Dark hollow scroll openings at both ends */}
        <mesh position={[0, 0.362, 0]}>
          <cylinderGeometry args={[0.056, 0.056, 0.008, 18]} />
          <meshStandardMaterial color="#9c8a6c" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.362, 0]}>
          <cylinderGeometry args={[0.056, 0.056, 0.008, 18]} />
          <meshStandardMaterial color="#9c8a6c" roughness={0.9} />
        </mesh>
        {/* Crimson silk ribbon wrap */}
        <mesh>
          <cylinderGeometry args={[0.098, 0.098, 0.09, 24]} />
          <meshStandardMaterial color="#9c2f2c" roughness={0.45} />
        </mesh>
        {/* Small gold wax seal */}
        <mesh position={[0, 0, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.052, 0.052, 0.025, 16]} />
          <meshStandardMaterial color="#d4b059" metalness={0.8} roughness={0.26} />
        </mesh>
      </group>

      {/* Recognisable Item 4 — Classic Yellow Sharpened Wooden Pencil */}
      <group ref={icon4Ref} position={[-0.22, 0.74, -0.52]} rotation={[0.18, 0.35, -0.68]} scale={1.15}>
        {/* Hex yellow wooden barrel */}
        <mesh castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.68, 6]} />
          <meshStandardMaterial color="#e0aa32" roughness={0.45} />
        </mesh>
        {/* Sharpened cream wood cone */}
        <mesh position={[0, 0.42, 0]} castShadow>
          <coneGeometry args={[0.05, 0.17, 16]} />
          <meshStandardMaterial color="#e8cfa0" roughness={0.78} />
        </mesh>
        {/* Graphite pencil tip */}
        <mesh position={[0, 0.485, 0]}>
          <coneGeometry args={[0.019, 0.055, 12]} />
          <meshStandardMaterial color="#25282c" roughness={0.5} />
        </mesh>
        {/* Silver metal ferrule band */}
        <mesh position={[0, -0.375, 0]}>
          <cylinderGeometry args={[0.053, 0.053, 0.085, 16]} />
          <meshStandardMaterial color="#c4c8cc" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Soft coral-pink eraser */}
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.049, 0.049, 0.075, 16]} />
          <meshStandardMaterial color="#dc8280" roughness={0.82} />
        </mesh>
      </group>
    </group>
  );
}

export default function AcademyBookScene({ scrollProgress = 0, active = true }) {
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
      camera={{ position: [0.22, 2.75, 5.15], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
    >
      {/* Warm scholarly library daylight */}
      <ambientLight intensity={0.78} color="#faf6ee" />
      <directionalLight
        position={[4.2, 5.5, 3.8]}
        intensity={1.75}
        color="#fff6e4"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4.2, 2.8, -2.0]} intensity={0.7} color="#c5d6ee" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#fff4df"
          position={[4, 4, 3]}
          scale={[6, 3.5, 1]}
          rotation={[0, -Math.PI / 4, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#d5e2f5"
          position={[-4, 3, 2]}
          scale={[5, 5, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
      </Environment>

      <AcademicBookRig scrollRef={scrollRef} pointerRef={pointerRef} active={active} />

      <ContactShadows
        position={[0, -0.78, 0]}
        opacity={0.28}
        scale={6.2}
        blur={2.4}
        far={2.4}
        color="#0f223d"
      />
    </Canvas>
  );
}
