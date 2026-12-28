import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/* 9 floating clickable browser screen frames arranged in a curved gallery arc */
const SCREEN_SPECS = [
  { route: '/cafe', label: 'D7 Cafe', tex: '/images/previews/cafe.png', pos: [-2.45, 0.92, -0.95], rot: [0.06, 0.34, -0.03] },
  { route: '/gym', label: 'D7 Gym', tex: '/images/previews/gym.png', pos: [0, 1.12, -1.25], rot: [0.08, 0, 0] },
  { route: '/institute', label: 'D7 Academy', tex: '/images/previews/institute.png', pos: [2.45, 0.92, -0.95], rot: [0.06, -0.34, 0.03] },
  { route: '/clinic', label: 'D7 Clinic', tex: '/images/previews/clinic.png', pos: [-2.72, -0.18, -0.4], rot: [0, 0.42, 0.02] },
  { route: '/interiors', label: 'D7 Interiors', tex: '/images/previews/interiors.png', pos: [0, -0.04, -0.18], rot: [0, 0, 0] },
  { route: '/store', label: 'D7 Bakery', tex: '/images/previews/store.png', pos: [2.72, -0.18, -0.4], rot: [0, -0.42, -0.02] },
  { route: '/mart', label: 'D7 Mart', tex: '/images/previews/mart.png', pos: [-2.28, -1.24, -0.78], rot: [-0.07, 0.32, 0.02] },
  { route: '/studio', label: 'D7 Studio', tex: '/images/previews/studio.png', fallbackTex: '/images/studio-hero.jpg', pos: [0, -1.22, -0.82], rot: [-0.08, 0, 0] },
  { route: '/auto', label: 'D7 Auto', tex: '/images/previews/auto.png', pos: [2.28, -1.24, -0.78], rot: [-0.07, -0.32, -0.02] },
];

function FloatingScreen({ spec, index, isHovered, onHover, onSelect, isDark, scrollRef }) {
  const groupRef = useRef(null);
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let mounted = true;
    loader.load(
      spec.tex,
      (tex) => {
        if (!mounted) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        setTexture(tex);
      },
      undefined,
      () => {
        if (spec.fallbackTex) {
          loader.load(spec.fallbackTex, (fTex) => {
            if (!mounted) {
              fTex.dispose();
              return;
            }
            fTex.colorSpace = THREE.SRGBColorSpace;
            setTexture(fTex);
          });
        }
      }
    );
    return () => {
      mounted = false;
    };
  }, [spec.tex, spec.fallbackTex]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = scrollRef.current;

    const bob = Math.sin(t * 0.8 + index * 0.7) * 0.045;
    const targetZ = spec.pos[2] + (isHovered ? 0.58 : 0) + s * 0.4;
    const targetScale = isHovered ? 1.09 : 1.0;

    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, spec.pos[1] + bob, Math.min(1, dt * 6));
    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, Math.min(1, dt * 7));
    const currS = groupRef.current.scale.x;
    const nextS = THREE.MathUtils.lerp(currS, targetScale, Math.min(1, dt * 7));
    groupRef.current.scale.setScalar(nextS);
  });

  const frameColor = isDark ? (isHovered ? '#f5c77e' : '#3a3a4a') : (isHovered ? '#1e3a2f' : '#d0cdc4');

  return (
    <group
      ref={groupRef}
      position={spec.pos}
      rotation={spec.rot}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover(spec);
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
        onHover(null);
      }}
      onClick={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onSelect(spec.route);
      }}
    >
      {/* Crisp razor-thin browser display frame with subtle specular rim */}
      <mesh position={[0, 0, -0.025]} castShadow>
        <boxGeometry args={[1.66, 1.02, 0.04]} />
        <meshStandardMaterial
          color={frameColor}
          emissive={isHovered ? (isDark ? '#f5c77e' : '#6d28d9') : '#000000'}
          emissiveIntensity={isHovered ? 0.35 : 0}
          roughness={0.32}
          metalness={0.42}
        />
      </mesh>
      {/* Actual rendered screenshot surface */}
      <mesh position={[0, 0, 0.002]}>
        <planeGeometry args={[1.56, 0.94]} />
        {texture ? (
          <meshBasicMaterial map={texture} toneMapped={false} />
        ) : (
          <meshStandardMaterial color={isDark ? '#242420' : '#ebe8e0'} />
        )}
      </mesh>
    </group>
  );
}

function ScreensGalleryRig({ scrollRef, pointerRef, isDark, hovered, onHover, onSelect, active }) {
  const rigRef = useRef(null);
  const { camera, size } = useThree();
  const isMobile = size.width < 640;

  useFrame((state, delta) => {
    if (!active || !rigRef.current) return;
    const dt = Math.min(delta, 0.05);
    const s = scrollRef.current;

    // Gentle panoramic parallax arc reacting smoothly to pointer & scroll
    const targetRotY = isMobile ? 0 : pointerRef.current.x * 0.14;
    const targetRotX = isMobile ? 0 : pointerRef.current.y * 0.07 - s * 0.08;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      targetRotY,
      Math.min(1, dt * 4)
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      targetRotX,
      Math.min(1, dt * 4)
    );

    // Responsive fit: ~18% larger & bolder on desktop, zero clipping at 390px mobile!
    const targetScale = isMobile ? 0.56 : 1.18;
    const currScale = rigRef.current.scale.x;
    const nextScale = THREE.MathUtils.lerp(currScale, targetScale, Math.min(1, dt * 6));
    rigRef.current.scale.setScalar(nextScale);

    const baseZ = isMobile ? 6.65 : 4.9;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseZ - s * 0.45, Math.min(1, dt * 4));
    camera.lookAt(0, -0.04, 0);
  });

  return (
    <group ref={rigRef}>
      {SCREEN_SPECS.map((spec, idx) => (
        <FloatingScreen
          key={spec.route}
          spec={spec}
          index={idx}
          isHovered={hovered?.route === spec.route}
          onHover={onHover}
          onSelect={onSelect}
          isDark={isDark}
          scrollRef={scrollRef}
        />
      ))}
    </group>
  );
}

export default function HomeScreensScene({
  scrollProgress = 0,
  active = true,
  isDark = false,
  onNavigate,
  onHoverChange,
}) {
  const scrollRef = useRef(scrollProgress);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.body.style.cursor = 'auto';
    };
  }, []);

  const handleHover = (spec) => {
    setHovered(spec);
    onHoverChange?.(spec);
  };

  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'demand'}
      camera={{ position: [0, 0.06, 4.9], fov: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
    >
      <ambientLight intensity={isDark ? 0.85 : 0.95} color="#ffffff" />
      <directionalLight position={[4, 5, 5]} intensity={1.55} color="#fff7ea" />
      <directionalLight position={[-4, 2, 3]} intensity={0.95} color={isDark ? '#8b5cf6' : '#e0f2fe'} />
      <directionalLight position={[3, -3, 2]} intensity={0.75} color={isDark ? '#38bdf8' : '#fef3c7'} />

      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[0, 4, 4]} scale={[8, 4, 1]} />
      </Environment>

      <ScreensGalleryRig
        scrollRef={scrollRef}
        pointerRef={pointerRef}
        isDark={isDark}
        hovered={hovered}
        onHover={handleHover}
        onSelect={(route) => onNavigate?.(route)}
        active={active}
      />
    </Canvas>
  );
}
