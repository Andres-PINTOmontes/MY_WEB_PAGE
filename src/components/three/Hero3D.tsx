import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function Manifold() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color('#184163') },
      uColorB: { value: new THREE.Color('#b6c6d9') }
    }),
    []
  );

  useFrame((state) => {
    if (!meshRef.current || !materialRef.current) {
      return;
    }

    const scrollMax = Math.max(1, document.body.scrollHeight - window.innerHeight);
    const scrollProgress = Math.min(1, Math.max(0, window.scrollY / scrollMax));

    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uScroll.value = scrollProgress;

    uniforms.uPointer.value.x = THREE.MathUtils.lerp(uniforms.uPointer.value.x, state.pointer.x, 0.08);
    uniforms.uPointer.value.y = THREE.MathUtils.lerp(uniforms.uPointer.value.y, state.pointer.y, 0.08);

    meshRef.current.rotation.x = 0.56 + uniforms.uPointer.value.y * 0.24;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.16 + uniforms.uPointer.value.x * 0.33;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <torusKnotGeometry args={[1.45, 0.33, 220, 24]} />
      <shaderMaterial
        ref={materialRef}
        transparent
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime;
          uniform float uScroll;
          uniform vec2 uPointer;
          varying vec2 vUv;
          varying float vNoise;

          float field(vec3 p) {
            float n = sin(p.x * 2.1 + uTime * 0.75) * 0.08;
            n += sin(p.y * 3.4 - uTime * 0.63) * 0.06;
            n += sin(p.z * 4.0 + uTime * 0.54) * 0.05;
            return n;
          }

          void main() {
            vUv = uv;
            vec3 offset = position + vec3(uPointer * 0.2, uScroll * 0.8);
            float n = field(offset);
            vNoise = n;

            vec3 displaced = position + normal * n;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
          }
        `}
        fragmentShader={`
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform float uTime;
          uniform vec2 uPointer;
          varying vec2 vUv;
          varying float vNoise;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
          }

          void main() {
            float t = smoothstep(0.0, 1.0, vUv.y + vNoise * 0.24 + uPointer.y * 0.08);
            vec3 base = mix(uColorA, uColorB, t);
            float grain = hash(vUv * vec2(540.0, 330.0) + uTime) * 0.06;
            gl_FragColor = vec4(base + grain, 0.9);
          }
        `}
      />
    </mesh>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 4], fov: 45 }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 2]} intensity={0.6} />
      <Float speed={0.85} rotationIntensity={0.18} floatIntensity={0.32}>
        <Manifold />
      </Float>
    </Canvas>
  );
}
