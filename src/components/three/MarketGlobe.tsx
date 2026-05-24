/* eslint-disable react-hooks/purity */
import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function GlobeParticles() {
  const meshRef = useRef<THREE.Points>(null!);
  const mouse = useRef({ x: 0, y: 0 });

  const geo = useMemo(() => {
    const COUNT = 1400;
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    const phi = Math.PI * (Math.sqrt(5) - 1);

    const pink = new THREE.Color('#FF2E93');
    const cyan = new THREE.Color('#06B6D4');
    const white = new THREE.Color('#ffffff');

    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;

      const r = 2.2;
      pos[i * 3] = x * r;
      pos[i * 3 + 1] = y * r;
      pos[i * 3 + 2] = z * r;

      // Distribute colors: ~60% pink, ~25% cyan, ~15% white
      const t = Math.random();
      let c: THREE.Color;
      if (t < 0.6) c = pink;
      else if (t < 0.85) c = cyan;
      else c = white;

      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      sizes[i] = 0.5 + Math.random() * 1.5;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return g;
  }, []);

  const material = useMemo(() => new THREE.PointsMaterial({
    size: 0.045,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
    depthWrite: false,
  }), []);

  // Inner ring particles
  const ringGeo = useMemo(() => {
    const COUNT = 180;
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const pink = new THREE.Color('#FF2E93');
    for (let i = 0; i < COUNT; i++) {
      const angle = (i / COUNT) * Math.PI * 2;
      const tilt = 0.3;
      pos[i * 3] = Math.cos(angle) * 2.5;
      pos[i * 3 + 1] = Math.sin(angle) * Math.sin(tilt) * 2.5 - 0.1;
      pos[i * 3 + 2] = Math.sin(angle) * Math.cos(tilt) * 2.5;
      col[i * 3] = pink.r * (0.6 + Math.random() * 0.4);
      col[i * 3 + 1] = pink.g;
      col[i * 3 + 2] = pink.b * (0.6 + Math.random() * 0.4);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, []);

  const ringMat = useMemo(() => new THREE.PointsMaterial({
    size: 0.07,
    vertexColors: true,
    transparent: true,
    opacity: 0.5,
    sizeAttenuation: true,
    depthWrite: false,
  }), []);

  useFrame(({ clock, gl }) => {
    void gl;
    const t = clock.getElapsedTime();
    if (!meshRef.current) return;

    // Base rotation
    meshRef.current.rotation.y += 0.003;

    // Mouse reactive tilt — smooth lerp
    meshRef.current.rotation.x += (mouse.current.y * 0.4 - meshRef.current.rotation.x) * 0.04;
    meshRef.current.rotation.z += (mouse.current.x * 0.15 - meshRef.current.rotation.z) * 0.04;

    // Breathing scale
    const breathe = 1 + Math.sin(t * 0.7) * 0.03;
    meshRef.current.scale.setScalar(breathe);
  });

  const onPointerMove = (e: PointerEvent) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  // Attach mouse listener on canvas mount
  useEffect(() => {
    window.addEventListener('pointermove', onPointerMove);
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <group ref={meshRef}>
      <points geometry={geo} material={material} />
      <points geometry={ringGeo} material={ringMat} rotation={[0.2, 0, 0.1]} />
    </group>
  );
}

export default function MarketGlobe() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 55 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent', width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.4} />
      <GlobeParticles />
    </Canvas>
  );
}
