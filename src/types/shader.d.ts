import { Object3DNode } from '@react-three/fiber';
import * as THREE from 'three';

interface ICagedCoreUniforms {
  u_time: { value: number };
  u_scroll_velocity: { value: number };
  u_scotopic_peak: { value: THREE.Color };
  u_void_albedo: { value: THREE.Color };
  u_decay_constant: { value: number };
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      shaderMaterial: Object3DNode<THREE.ShaderMaterial, typeof THREE.ShaderMaterial> & {
        uniforms?: ICagedCoreUniforms;
        vertexShader?: string;
        fragmentShader?: string;
      };
    }
  }
}