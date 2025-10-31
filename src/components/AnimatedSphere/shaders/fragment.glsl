uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec2 vUv;
varying float vNoise;

void main() {
  vec3 color = mix(uColorA, uColorB, vNoise);
  gl_FragColor = vec4(color, 1.0);
}