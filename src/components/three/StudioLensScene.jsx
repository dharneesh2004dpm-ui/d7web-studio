import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/* Procedural anodized lens barrel texture with crisp white aperture f-stop markings */
function createApertureRingTexture() {
  const w = 1024;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#141414';
  ctx.fillRect(0, 0, w, h);

  // Fine knurled ridges
  ctx.fillStyle = '#222222';
  for (let x = 0; x < w; x += 6) {
    ctx.fillRect(x, 0, 2, h * 0.42);
  }

  // Crisp engraved f-stop numbers
  ctx.fillStyle = '#f0f0f0';
  ctx.font = '600 32px monospace';
  ctx.textAlign = 'center';
  const stops = ['1.4', '2', '2.8', '4', '5.6', '8', '11', '16', '22'];
  stops.forEach((s, i) => {
    const x = 64 + i * (w - 128) / (stops.length - 1);
    ctx.fillText(s, x, 98);
    ctx.fillRect(x - 1, 52, 2, 16);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

/* Single curved iris aperture blade sized strictly inside the 1.28 baffle ring */
function createBladeGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(0.28, 0.06, 0.56, 0.22);
  shape.lineTo(0.64, -0.14);
  shape.quadraticCurveTo(0.32, -0.26, 0, -0.08);
  shape.closePath();
  return new THREE.ShapeGeometry(shape, 12);
}

function CameraLensRig({ scrollRef, pointerRef, active }) {
  const lensRef = useRef(null);
  const bladeRefs = useRef([]);
  const photoMatRef = useRef(null);
  const { camera } = useThree();
  const smoothScroll = useRef(0);

  const { ringTex, bladeGeo, photoTex } = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const pTex = loader.load('/images/photos/studio-bridal.jpg');
    pTex.colorSpace = THREE.SRGBColorSpace;
    return {
      ringTex: createApertureRingTexture(),
      bladeGeo: createBladeGeometry(),
      photoTex: pTex,
    };
  }, []);

  useEffect(() => {
    return () => {
      ringTex.dispose();
      bladeGeo.dispose();
      photoTex.dispose();
    };
  }, [ringTex, bladeGeo, photoTex]);

  const bladeCount = 8;

  useFrame((state, delta) => {
    if (!active || !lensRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollRef.current,
      Math.min(1, dt * 5)
    );
    const s = smoothScroll.current;

    // Gentle museum turntable wobble reacting smoothly to pointer
    lensRef.current.rotation.y = Math.sin(t * 0.35) * 0.08 + pointerRef.current.x * 0.14;
    lensRef.current.rotation.x = Math.cos(t * 0.3) * 0.04 + pointerRef.current.y * 0.08;

    // 8-blade iris opens smoothly on scroll (with slight open resting preview so color peeks through!)
    const openFactor = THREE.MathUtils.clamp(0.18 + s * 1.15, 0.15, 1.0);
    bladeRefs.current.forEach((blade) => {
      if (!blade) return;
      blade.rotation.z = THREE.MathUtils.lerp(0.14, -0.78, openFactor);
    });

    if (photoMatRef.current) {
      photoMatRef.current.opacity = THREE.MathUtils.lerp(0.65, 1.0, openFactor);
    }

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 5.85 - s * 0.45, Math.min(1, dt * 4));
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={lensRef} scale={0.94}>
      {/* Outer anodized aluminum barrel */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.48, 1.56, 0.92, 64, 1, true]} />
        <meshStandardMaterial color="#181818" metalness={0.82} roughness={0.32} side={THREE.DoubleSide} />
      </mesh>

      {/* Engraved f-stop aperture collar */}
      <mesh position={[0, 0, 0.24]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.505, 1.505, 0.34, 64, 1, true]} />
        <meshStandardMaterial map={ringTex} metalness={0.62} roughness={0.42} />
      </mesh>

      {/* Front machined chrome bezel ring */}
      <mesh position={[0, 0, 0.45]}>
        <torusGeometry args={[1.44, 0.055, 20, 72]} />
        <meshStandardMaterial color="#d4d4d4" metalness={0.94} roughness={0.18} />
      </mesh>

      {/* Inner matte stepped baffle ring */}
      <mesh position={[0, 0, 0.34]}>
        <torusGeometry args={[1.28, 0.08, 16, 64]} />
        <meshStandardMaterial color="#101010" metalness={0.4} roughness={0.65} />
      </mesh>

      {/* Deep solid lens back housing */}
      <mesh position={[0, 0, -0.46]}>
        <circleGeometry args={[1.56, 64]} />
        <meshStandardMaterial color="#0b0b0b" roughness={0.9} />
      </mesh>

      {/* REAL COLOR PHOTOGRAPH REVEALED INSIDE THE LENS (the ONLY color on the page!) */}
      <mesh position={[0, 0, -0.08]}>
        <circleGeometry args={[1.18, 64]} />
        <meshBasicMaterial ref={photoMatRef} map={photoTex} transparent opacity={0.85} />
      </mesh>

      {/* Animated 8-Blade Iris Aperture Diaphragm */}
      <group position={[0, 0, 0.14]}>
        {Array.from({ length: bladeCount }).map((_, idx) => {
          const angle = (idx / bladeCount) * Math.PI * 2;
          return (
            <group key={idx} rotation={[0, 0, angle]}>
              <group
                ref={(el) => (bladeRefs.current[idx] = el)}
                position={[0.56, 0.56, 0]}
              >
                <mesh geometry={bladeGeo}>
                  <meshStandardMaterial
                    color="#1a1a1a"
                    metalness={0.68}
                    roughness={0.42}
                    side={THREE.DoubleSide}
                  />
                </mesh>
              </group>
            </group>
          );
        })}
      </group>

      {/* Subtle glass front optical element sheen */}
      <mesh position={[0, 0, 0.38]}>
        <circleGeometry args={[1.24, 64]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transparent
          opacity={0.1}
          roughness={0.05}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.04}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default function StudioLensScene({ scrollProgress = 0, active = true }) {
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
      camera={{ position: [0, 0, 5.85], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
    >
      {/* Pure neutral monochrome gallery lighting */}
      <ambientLight intensity={0.42} color="#ffffff" />
      <directionalLight position={[4, 4, 4]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-4, -3, 2]} intensity={1.1} color="#d4d4d4" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.4}
          color="#ffffff"
          position={[0, 3, 4]}
          scale={[6, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#e5e5e5"
          position={[-5, 2, 2]}
          scale={[6, 3, 1]}
          rotation={[0, Math.PI / 3, 0]}
        />
      </Environment>

      <CameraLensRig scrollRef={scrollRef} pointerRef={pointerRef} active={active} />
    </Canvas>
  );
}
