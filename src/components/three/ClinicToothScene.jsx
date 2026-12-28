import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

/* Smooth single-piece organic sculpted molar crown (zero visible seams!) */
function createSmoothMolarCrown() {
  const geo = new THREE.SphereGeometry(1, 64, 48);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x;
    const ny = v.y;
    const nz = v.z;

    // Rounded-square organic tooth width (slightly wider side-to-side)
    const sqFactor = 1.0 + 0.14 * Math.pow(Math.abs(nx * nz), 0.9);
    let x = nx * 0.88 * sqFactor;
    let z = nz * 0.78 * sqFactor;
    let y = ny * 0.62;

    if (ny > 0) {
      // Smooth 4-cusp occlusal topography with gentle central depression
      const cuspBoost =
        Math.pow(Math.max(0, Math.abs(nx) - 0.12), 1.35) *
        Math.pow(Math.max(0, Math.abs(nz) - 0.12), 1.35) *
        0.58;
      const centerDip = Math.exp(-(nx * nx + nz * nz) * 4.2) * 0.18;
      const ridge = (Math.sin(nx * Math.PI * 1.15) * Math.sin(nx * Math.PI * 1.15)) * 0.04;
      y += cuspBoost - centerDip + ridge * Math.max(0, 1 - Math.abs(nz));
      // Softly flatten upper silhouette so it reads unmistakably as a ceramic molar
      y = Math.min(y, 0.56 + cuspBoost * 0.4);
    } else {
      // Smooth gentle cervical waist taper toward the roots (no sharp cylinder step!)
      const waist = Math.pow(-ny, 1.4);
      x *= 1.0 - waist * 0.34;
      z *= 1.0 - waist * 0.34;
      y *= 0.88;
    }

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/* Smooth rounded organic root using LatheGeometry profile with spherical tip cap */
function createOrganicRootGeometry() {
  const pts = [];
  const segs = 22;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs; // 0 = bottom rounded tip -> 1 = top inside crown
    let r;
    let y;
    if (t < 0.14) {
      const a = (t / 0.14) * (Math.PI / 2);
      r = Math.sin(a) * 0.11;
      y = -1.08 + (1 - Math.cos(a)) * 0.09;
    } else {
      const u = (t - 0.14) / 0.86;
      r = THREE.MathUtils.lerp(0.11, 0.39, Math.pow(u, 0.82));
      y = THREE.MathUtils.lerp(-0.99, -0.02, u);
    }
    pts.push(new THREE.Vector2(r, y));
  }
  const geo = new THREE.LatheGeometry(pts, 32);
  // Subtle organic natural curvature
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = THREE.MathUtils.clamp((-0.02 - y) / 1.06, 0, 1);
    pos.setX(i, pos.getX(i) + Math.pow(t, 1.65) * 0.11);
  }
  geo.computeVertexNormals();
  return geo;
}

function PorcelainToothRig({ scrollRef, pointerRef, active }) {
  const groupRef = useRef(null);
  const { camera } = useThree();
  const smoothScroll = useRef(0);

  const geos = useMemo(() => {
    return {
      crown: createSmoothMolarCrown(),
      root: createOrganicRootGeometry(),
    };
  }, []);

  useEffect(() => {
    return () => {
      geos.crown.dispose();
      geos.root.dispose();
    };
  }, [geos]);

  const enamelMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        roughness: 0.16,
        metalness: 0.0,
        clearcoat: 0.82,
        clearcoatRoughness: 0.12,
        reflectivity: 0.72,
      }),
    []
  );

  const rootMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#f7f8f7',
        roughness: 0.22,
        metalness: 0.0,
        clearcoat: 0.55,
        clearcoatRoughness: 0.18,
      }),
    []
  );

  useEffect(() => {
    return () => {
      enamelMaterial.dispose();
      rootMaterial.dispose();
    };
  }, [enamelMaterial, rootMaterial]);

  useFrame((state, delta) => {
    if (!active || !groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollRef.current,
      Math.min(1, dt * 4)
    );
    const s = smoothScroll.current;

    // Gentle calm breathing float + slight angled perspective so crown cusps read beautifully
    groupRef.current.position.y = 0.08 + Math.sin(t * 1.0) * 0.08 + s * 0.24;
    groupRef.current.rotation.y = -0.28 + Math.sin(t * 0.42) * 0.2 + pointerRef.current.x * 0.22 + s * 0.45;
    groupRef.current.rotation.x = 0.2 + Math.cos(t * 0.5) * 0.03 + pointerRef.current.y * 0.08;
    groupRef.current.rotation.z = Math.sin(t * 0.35) * 0.04;

    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 4.9 - s * 0.25, Math.min(1, dt * 3));
    camera.lookAt(0, -0.02, 0);
  });

  return (
    <group>
      {/* Clean soft backdrop disk behind the tooth (zero cutting rings!) */}
      <mesh position={[0, 0.04, -1.25]}>
        <circleGeometry args={[1.42, 64]} />
        <meshBasicMaterial color="#dfeeea" transparent opacity={0.55} />
      </mesh>

      {/* Solid glossy white porcelain molar tooth */}
      <group ref={groupRef} scale={0.95}>
        <mesh
          geometry={geos.crown}
          material={enamelMaterial}
          position={[0, 0.22, 0]}
          castShadow
          receiveShadow
        />

        {/* Smooth twin front/back organic roots with rounded tips */}
        <mesh
          geometry={geos.root}
          material={rootMaterial}
          position={[-0.29, 0.06, 0.04]}
          rotation={[0, Math.PI, -0.08]}
          castShadow
        />
        <mesh
          geometry={geos.root}
          material={rootMaterial}
          position={[0.29, 0.06, -0.02]}
          rotation={[0, 0, -0.08]}
          castShadow
        />
        <mesh
          geometry={geos.root}
          material={rootMaterial}
          position={[0.02, 0.04, -0.28]}
          rotation={[-0.1, Math.PI * 0.5, 0]}
          scale={[0.88, 0.9, 0.88]}
          castShadow
        />

        {/* Delicate floating care sparkle */}
        <mesh position={[0.96, 0.72, 0.32]}>
          <octahedronGeometry args={[0.065, 0]} />
          <meshStandardMaterial
            color="#e6f8f5"
            emissive="#4da69c"
            emissiveIntensity={0.65}
            roughness={0.12}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function ClinicToothScene({ scrollProgress = 0, active = true }) {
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
      camera={{ position: [0, 0.58, 4.9], fov: 35 }}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
    >
      {/* Clean neutral studio lighting so tooth reads solid glossy white enamel */}
      <ambientLight intensity={0.78} color="#f8f9fa" />
      <directionalLight
        position={[3.6, 5.2, 4.6]}
        intensity={1.55}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4.0, 2.0, 2.2]} intensity={0.72} color="#e8ecee" />
      <directionalLight position={[0.2, -1.2, -2.8]} intensity={0.38} color="#cfd6d8" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#ffffff"
          position={[4, 4, 3]}
          scale={[6, 4, 1]}
          rotation={[0, -Math.PI / 4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#f3f5f6"
          position={[-4, 3, 2]}
          scale={[6, 4, 1]}
          rotation={[0, Math.PI / 4, 0]}
        />
      </Environment>

      <PorcelainToothRig scrollRef={scrollRef} pointerRef={pointerRef} active={active} />

      <ContactShadows
        position={[0, -1.32, 0]}
        opacity={0.22}
        scale={5.0}
        blur={2.5}
        far={2.6}
        color="#0e3c39"
      />
    </Canvas>
  );
}
