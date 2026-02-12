"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { 
  Float, 
  MeshTransmissionMaterial, 
  Environment, 
  PerspectiveCamera,
  Text
} from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";

function Monolith() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += 0.005;
    meshRef.current.rotation.z += 0.002;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <boxGeometry args={[2, 3.5, 0.5]} />
        <MeshTransmissionMaterial
          backside
          samples={16}
          resolution={512}
          thickness={0.2}
          roughness={0.1}
          anisotropy={1}
          chromaticAberration={0.05}
          distortion={0.3}
          distortionScale={0.5}
          temporalDistortion={0.1}
          clearcoat={1}
          color="#1a1a1a"
        />
      </mesh>
      {/* Glowing code lines simulated with thin meshes */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[0, i * 0.5 - 1, 0.26]}>
          <planeGeometry args={[1.5, 0.02]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.5} />
        </mesh>
      ))}
    </Float>
  );
}

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 -z-10 h-screen w-full">
      <Canvas 
        dpr={[1, 2]} 
        gl={{ antialias: true, alpha: true, stencil: false, depth: true }}
        camera={{ position: [0, 0, 8], fov: 35 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <Monolith />
          
          <Environment preset="city" />

          <EffectComposer>
            <Bloom luminanceThreshold={1} mipmapBlur intensity={0.5} radius={0.4} />
            <Noise opacity={0.05} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
