import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh, ShaderMaterial } from 'three';

const vertexShader = `
  varying vec2 floorPoint;
  void main() {
    floorPoint = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

const fragmentShader = `
  varying vec2 floorPoint;
  uniform float progress;
  float line(float d, float width, float aa) {
    return 1. - smoothstep(width, width + aa, abs(d));
  }
  void main() {
    float radius = length(floorPoint);
    float aa = max(fwidth(radius), 0.001);
    float rim = 2.45 + progress * 0.57;
    float distanceToRim = radius - rim;
    float angle = atan(floorPoint.y, floorPoint.x) / 6.2831853 + 0.5;
    float ticks = angle * 120.;
    float major = step(mod(floor(ticks + 0.5), 10.), 0.1);
    float radial = line(distanceToRim, 0.004, aa);
    float mark = line(fract(ticks + 0.5) - 0.5, 0.028, min(0.3, fwidth(ticks)));
    mark *= step(0.025, distanceToRim) * step(distanceToRim, 0.078 + major * 0.1);
    float arc = smoothstep(angle - 0.025, angle + 0.025, progress);
    float gauge = line(distanceToRim + 0.055, 0.009, aa) * arc;
    float axes = line(min(abs(floorPoint.x), abs(floorPoint.y)), 0.003, aa)
      * smoothstep(1.4, 2.6, radius) * step(distanceToRim, 0.);
    vec3 ink = mix(vec3(0.64,0.72,0.84), vec3(1.,0.035,0.045), gauge);
    float a = 0.34 * radial + 0.56 * mark + 0.84 * gauge + 0.18 * axes;
    gl_FragColor = vec4(ink, a * smoothstep(0.,0.22,progress));
  }
`;

export function EngineeringDial({ progress }: { progress: MutableRefObject<number> }) {
  const shader = useRef<ShaderMaterial>(null);
  const mesh = useRef<Mesh>(null);
  const uniforms = useMemo(() => ({ progress: { value: 0 } }), []);
  useFrame(() => {
    if (shader.current) shader.current.uniforms.progress.value = progress.current;
    if (mesh.current) mesh.current.visible = progress.current > 0.001;
  });
  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.007, 0]} renderOrder={3}>
      <planeGeometry args={[7.1, 7.1]} />
      <shaderMaterial ref={shader} transparent depthWrite={false} uniforms={uniforms}
        vertexShader={vertexShader} fragmentShader={fragmentShader} />
    </mesh>
  );
}
