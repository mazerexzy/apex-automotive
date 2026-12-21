import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertex = `
  varying vec2 screen;
  uniform float depth;
  void main() {
    screen = uv;
    vec4 projected = projectionMatrix * vec4(0., 0., -depth, 1.);
    gl_Position = vec4(position.xy * 2., projected.z / projected.w, 1.);
  }`;

const fragment = `
  varying vec2 screen;
  uniform float horizon, fade, offset, phase;
  void main() {
    vec2 p = vec2(screen.x - .5 - offset, 1. - screen.y);
    float x = p.x + .065 * sin(phase + 3. * p.y);
    float y = p.y - .46 + .15 * p.x;
    vec3 c = mix(vec3(.99,.525,.53),vec3(.42,.21,.81),smoothstep(-.4,.38,x));
    c += vec3(.24,.22,.22)*exp(-13.*(x+.09)*(x+.09)-24.*y*y);
    float vignette = exp(-2.4*x*x - 5.2*y*y);
    c = mix(vec3(.078,.032,.14),c,vignette);
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    gl_FragColor = vec4(c + (grain-.5)*.016, fade*(1.-smoothstep(horizon-.19,horizon,p.y)));
  }`;

export function StudioBackdrop({ active, ready, reducedMotion }: {
  active: boolean; ready: boolean; reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>>(null);
  const uniforms = useMemo(() => ({
    fade: {value: 0}, phase: {value: 0}, horizon: {value: .5}, depth: {value: 12}, offset: {value: 0},
  }), []);
  useFrame(({ camera, pointer }, delta) => {
    if (!ref.current) return;
    const u = ref.current.material.uniforms;
    const dt = Math.min(.05, delta);
    const strength = ready ? (active ? 1 : .54) : 0;
    u.fade.value = reducedMotion ? strength : THREE.MathUtils.damp(u.fade.value, strength, 5, dt);
    if (!reducedMotion) u.phase.value += dt * .32;
    u.depth.value = camera.position.length() + 3.3;
    // Feather the wall before its depth plane meets the studio floor.
    const m = camera.matrixWorld.elements;
    const projection = camera.projectionMatrix.elements;
    const h = camera.position.y - m[9] * u.depth.value;
    u.horizon.value = .5 * (1 + projection[9] + h * projection[5] / (u.depth.value * m[5]));
    u.offset.value = THREE.MathUtils.damp(u.offset.value, reducedMotion ? 0 : -pointer.x * .009, 3, dt);
  });
  return <mesh ref={ref} frustumCulled={false} renderOrder={-2}>
    <planeGeometry args={[1,1]} />
    <shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment}
      transparent depthWrite={false} toneMapped={false} />
  </mesh>;
}
