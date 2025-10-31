import { useMemo } from 'react';
import * as THREE from 'three';

const COLORS = {
  PRIMARY: '#8B0F97',
  SECONDARY: '#2D4B5C',
  ACCENT1: '#29185D',
  ACCENT2: '#022C35',
  HIGHLIGHT: '#61025F',
  LIGHT: '#F9ECF8',
};

export function useSphereUniforms() {
  return useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(COLORS.PRIMARY) },
      uColorB: { value: new THREE.Color(COLORS.ACCENT2) },
    }),
    []
  );
}