import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';

import { approach, mechanism } from '../animations/story';
import { evaluateStaggerProgress } from '../config/engineeringData';

// A single transparent sheet with a broad penumbra for the chassis and
// individual footprints following the two axle tracks. No extra scene pass.
export function AssemblyShadows() {
  const uniforms = useMemo(() => ({
    front: { value: 0 }, rear: { value: 0 }, lift: { value: 1 },
  }), []);
  useFrame(() => {
    const { split: explosion, lift } = mechanism(approach.current);
    uniforms.front.value = 1.22 * 1.22 * evaluateStaggerProgress(explosion, .30, .72);
    uniforms.rear.value = 1.22 * 1.22 * evaluateStaggerProgress(explosion, .34, .76);
    uniforms.lift.value = lift;
  });
  return <mesh rotation-x={-Math.PI / 2} renderOrder={-1}>
    <planeGeometry args={[12,12]} />
    <shaderMaterial transparent depthWrite={false} uniforms={uniforms}
      vertexShader={`
        varying vec2 floorPos;
        void main(){
          floorPos = vec2(position.x,-position.y);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        }
      `}
      fragmentShader={`
        varying vec2 floorPos;
        uniform float front, rear, lift;
        float soft(vec2 d, vec2 spread) {
          vec2 r = d / spread;
          return exp(-dot(r,r));
        }
        void main(){
          vec2 p = floorPos;
          float body = soft(p + vec2(.06,.04), vec2(1.22,2.28) + lift * .24);
          float base = soft(p, vec2(.88,1.92) + lift * .18);
          vec2 hub = vec2(abs(p.x), p.y);
          vec2 blur = vec2(.24,.34) + lift * .22;
          float tyres = soft(hub - vec2(.82+front,1.17),blur)
                      + soft(hub - vec2(.82+rear,-1.29),blur);
          float density = clamp(body * .24 + base * (.52 - .24 * lift) + tyres * (.56 - .28 * lift), 0., .88);
          // Fade in cleanly only as the car lifts; grounded rest uses the 2K Blender Cycles shadow map
          density *= smoothstep(0.015, 0.22, lift);
          gl_FragColor = vec4(.015,.017,.02, density);
        }
      `} />
  </mesh>;
}
