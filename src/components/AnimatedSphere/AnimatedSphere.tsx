import { useRef } from 'react';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';
import vertexShader from './shaders/vertex.glsl';
import fragmentShader from './shaders/fragment.glsl';
import { useSphereAnimation } from './hooks/useSphereAnimation';
import { useSphereUniforms } from './hooks/useSphereUniforms';

export function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useSphereUniforms();

  useSphereAnimation(meshRef, materialRef);

  return (
    <Sphere args={[1, 64, 64]} ref={meshRef}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        opacity={0.9}
      />
    </Sphere>
  );
}