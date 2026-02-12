"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { useInView } from "framer-motion";

const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uHover;
  uniform float uRipple;
  uniform vec2 uMouse;

  void main() {
    vec2 uv = vUv;
    
    // Water droplet ripple effect centered at mouse
    float d = distance(uv, uMouse);
    float ripple = sin(d * 30.0 - uTime * 4.0) * 0.01 * uRipple;
    uv += ripple;

    vec4 color = texture2D(uTexture, uv);
    
    // Black and white to color transition
    float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    vec3 bw = vec3(gray);
    vec3 finalColor = mix(bw, color.rgb, uHover);
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function RippleImage({ url }: { url: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, url);
  const hoverState = useRef(0);

  const uniforms = useMemo(() => ({
    uTexture: { value: texture },
    uTime: { value: 0 },
    uHover: { value: 0 },
    uRipple: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) }
  }), [texture]);

  useFrame((state) => {
    const { clock, mouse } = state;
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = clock.getElapsedTime();
      
      // Update mouse uniform (convert from [-1, 1] to [0, 1])
      material.uniforms.uMouse.value.set(
        (mouse.x + 1) / 2,
        (mouse.y + 1) / 2
      );

      // Smooth hover transition for color
      material.uniforms.uHover.value = THREE.MathUtils.lerp(
        material.uniforms.uHover.value,
        hoverState.current ? 1 : 0,
        0.05
      );

      // Ripple effect logic: trigger only on hover start and decay
      if (hoverState.current) {
        material.uniforms.uRipple.value = THREE.MathUtils.lerp(
          material.uniforms.uRipple.value,
          1.0,
          0.1
        );
        // Slowly decay ripple even if still hovering
        setTimeout(() => {
          if (hoverState.current) {
            material.uniforms.uRipple.value *= 0.95;
          }
        }, 1000);
      } else {
        material.uniforms.uRipple.value = THREE.MathUtils.lerp(
          material.uniforms.uRipple.value,
          0,
          0.1
        );
      }
    }
  });

  return (
    <mesh 
      ref={meshRef}
      onPointerOver={() => (hoverState.current = 1)}
      onPointerOut={() => (hoverState.current = 0)}
    >
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial 
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function ProfileImage({ url, className }: { url: string; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <img 
        src={url} 
        alt="Profile" 
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
      />
    </div>
  );
}
