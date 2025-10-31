import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { AnimatedSphere } from '../AnimatedSphere/AnimatedSphere';
import { SceneLighting } from './SceneLighting';

export function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3] }}
      style={{ background: '#04292A' }}
    >
      <SceneLighting />
      <AnimatedSphere />
      <OrbitControls 
        enableZoom={true}
        enablePan={false}
        maxPolarAngle={Math.PI / 1.5}
        minPolarAngle={Math.PI / 3}
      />
    </Canvas>
  );
}