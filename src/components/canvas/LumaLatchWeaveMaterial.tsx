import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LumaLatchWeaveMaterialProps {
  scrollVelocity: number;
}

// Custom Shader Definition conforming to the strict Optical Occlusion Law
const CagedCoreShader = {
  uniforms: {
    u_time: { value: 0 },
    u_scroll_velocity: { value: 0 },
    u_scotopic_peak: { value: new THREE.Color('#B4FFC8') }, // 520.4nm Emerald-Lime
    u_void_albedo: { value: new THREE.Color('#050505') },    // Scotopic Void
    u_decay_constant: { value: 3.559 }                     // Host matrix density anchor
  },
  vertexShader: `
    uniform float u_scroll_velocity;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      
      // Lens Distortion & Orthographic Lens Stretch via velocity (Quality #12)
      vec3 pos = position;
      pos.z += sin(pos.y * 2.0) * (u_scroll_velocity * 0.035);
      
      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 u_scotopic_peak;
    uniform vec3 u_void_albedo;
    uniform float u_scroll_velocity;
    uniform float u_time;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vViewPosition;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);
      
      // Strict Anisotropic Occlusion Law Check (Quality #2)
      float dotProduct = dot(normal, viewDir);
      
      // Fragment emission into discrete crystalline slots inside deep weave valleys
      float weaveRecessMask = step(0.78, sin(vUv.x * 120.0) * cos(vUv.y * 120.0));
      
      // Time-Dilation: Reveal SrAl2O4 crystal shards only during peak immobility (Quality #10)
      float crystalShardVisibility = smoothstep(0.1, 0.0, u_scroll_velocity);
      float microFleck = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453);
      
      vec3 finalEmission = u_scotopic_peak * weaveRecessMask * (0.3 + (microFleck * crystalShardVisibility * 0.7));
      
      // Secondary bounce suppression forces deep recesses to drop directly into absolute black
      if (dotProduct < 0.45) {
        gl_FragColor = vec4(u_void_albedo, 1.0);
      } else {
        gl_FragColor = vec4(finalEmission, 1.0);
      }
    }
  `
};

export const LumaLatchWeaveMaterial: React.FC<LumaLatchWeaveMaterialProps> = ({ scrollVelocity }) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Deep clone uniforms per instance to prevent cross-contamination across meshes
  const clonedUniforms = useMemo(() => THREE.UniformsUtils.clone(CagedCoreShader.uniforms), []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.getElapsedTime();
      // Pipe immediate frame runtime inertia calculations down to GPU uniforms
      materialRef.current.uniforms.u_scroll_velocity.value = scrollVelocity;
    }
  });

  return (
    <shaderMaterial
      ref={materialRef}
      uniforms={clonedUniforms}
      vertexShader={CagedCoreShader.vertexShader}
      fragmentShader={CagedCoreShader.fragmentShader}
      transparent={false}
      depthWrite={true}
      blending={THREE.NoBlending} // Suppress digital alpha blurring halos
    />
  );
};