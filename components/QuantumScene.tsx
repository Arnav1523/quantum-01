'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function QuantumCore() {
  const group = useRef<THREE.Group>(null);
  const nucleus = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const electronGroup = useRef<THREE.Group>(null);
  const reducedMotion = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    const pointer = state.pointer;
    if (group.current) {
      group.current.rotation.y += (pointer.x * .42 - group.current.rotation.y) * .025;
      group.current.rotation.x += (pointer.y * .25 - group.current.rotation.x) * .025;
      group.current.position.y = Math.sin(t * .65) * .075;
    }
    if (nucleus.current) {
      nucleus.current.rotation.x += delta * .13;
      nucleus.current.rotation.y -= delta * .2;
    }
    if (shell.current) {
      shell.current.rotation.y -= delta * .08;
      shell.current.rotation.z += delta * .035;
    }
    if (rings.current) rings.current.rotation.z = Math.sin(t * .22) * .08;
    if (electronGroup.current) electronGroup.current.rotation.y += delta * .12;
  });

  return <group ref={group}>
    <mesh ref={nucleus}>
      <icosahedronGeometry args={[.76, 5]}/>
      <meshPhysicalMaterial color="#6d51b7" emissive="#542aa9" emissiveIntensity={1.55} roughness={.13} metalness={.42} transmission={.32} thickness={1.8} transparent opacity={.88} clearcoat={1}/>
    </mesh>
    <mesh ref={shell}>
      <icosahedronGeometry args={[.91, 3]}/>
      <meshBasicMaterial color="#c4adff" wireframe transparent opacity={.2}/>
    </mesh>
    <group ref={rings}>
      {[0, 1, 2, 3, 4].map(i => <mesh key={i} rotation={[i * .82, i * 1.07, i * .44]}>
        <torusGeometry args={[1.35 + i * .16, .007 + (i % 2) * .003, 8, 220]}/>
        <meshBasicMaterial color={i % 2 ? '#9d83ff' : '#e9bd77'} transparent opacity={.72}/>
      </mesh>)}
    </group>
    <group ref={electronGroup}>
      {Array.from({ length: 34 }, (_, i) => {
        const a = i / 34 * Math.PI * 2;
        const r = 1.42 + (i % 4) * .15;
        return <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r * .7, Math.sin(a * 2.1) * .42]}>
          <sphereGeometry args={[i % 5 === 0 ? .028 : .017, 10, 10]}/>
          <meshBasicMaterial color={i % 3 === 0 ? '#fff0c8' : i % 2 ? '#a58aff' : '#8bdcff'}/>
        </mesh>;
      })}
    </group>
    <pointLight position={[0, 0, 0]} intensity={4.2} color="#a080ff" distance={5}/>
  </group>;
}

function ShaderParticleField() {
  const points = useRef<THREE.Points>(null);
  const reducedMotion = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5) },
  }), []);
  const data = useMemo(() => {
    const count = typeof window !== 'undefined' && window.innerWidth < 700 ? 1250 : 2800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.0 + Math.random() * 1.65;
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(v) * Math.cos(u);
      positions[i * 3 + 1] = radius * Math.sin(v) * Math.sin(u);
      positions[i * 3 + 2] = radius * Math.cos(v);
      const gold = Math.random() > .72;
      colors[i * 3] = gold ? 1 : .48;
      colors[i * 3 + 1] = gold ? .76 : .39;
      colors[i * 3 + 2] = gold ? .43 : 1;
    }
    return { positions, colors };
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    uniforms.uTime.value = state.clock.elapsedTime;
    if (points.current) {
      points.current.rotation.y += delta * .018;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * .12) * .035;
      points.current.rotation.z = state.pointer.x * .025;
    }
  });

  return <points ref={points}>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" count={data.positions.length / 3} array={data.positions} itemSize={3}/>
      <bufferAttribute attach="attributes-aColor" count={data.colors.length / 3} array={data.colors} itemSize={3}/>
    </bufferGeometry>
    <shaderMaterial
      transparent
      depthWrite={false}
      uniforms={uniforms}
      vertexShader={`
        uniform float uTime;
        uniform float uPixelRatio;
        attribute vec3 aColor;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          float wave = sin(uTime * 0.32 + p.y * 1.7 + p.x * 1.25) * 0.045;
          p += normalize(position) * wave;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = (1.8 + 1.6 * (0.5 + 0.5 * sin(uTime + p.x * 2.0))) * uPixelRatio * (7.0 / max(1.0, -mvPosition.z));
          vColor = aColor;
          vAlpha = 0.48 + 0.42 * (0.5 + 0.5 * sin(uTime * 0.8 + p.z * 2.2));
        }
      `}
      fragmentShader={`
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec2 p = gl_PointCoord - vec2(0.5);
          float d = length(p);
          float core = 1.0 - smoothstep(0.04, 0.5, d);
          float glow = exp(-d * 8.0) * 0.35;
          float alpha = (core + glow) * vAlpha;
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(vColor * (1.0 + glow), alpha);
        }
      `}
    />
  </points>;
}

function SceneContent() {
  return <>
    <color attach="background" args={['#07070d']}/>
    <ambientLight intensity={.48}/>
    <pointLight position={[3, 3, 3]} intensity={18} color="#9b7cff"/>
    <pointLight position={[-3, -2, -2]} intensity={10} color="#e7ae61"/>
    <Stars radius={75} depth={42} count={1700} factor={3} saturation={.35} fade speed={.22}/>
    <ShaderParticleField/>
    <Float speed={1.1} rotationIntensity={.1} floatIntensity={.24}><QuantumCore/></Float>
  </>;
}

export default function QuantumScene() {
  return <Canvas fallback={<div className="scene-loading">3D RENDERING UNAVAILABLE — CONTINUE EXPLORING</div>} camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}>
    <SceneContent/>
  </Canvas>;
}
