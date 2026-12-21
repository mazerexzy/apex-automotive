import * as THREE from 'three';

const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    // Soft architectural overhead luminance centered subtly above the vehicle bay
    vec2 center = vec2(0.58 + uPointer.x * 0.025, 0.56 + uPointer.y * 0.015);
    vec2 delta = (vUv - center) * vec2(1.55, 2.35);
    float radial = exp(-dot(delta, delta) * 3.4);

    // Guarantee exact zero alpha well before every plane edge (zero visible seams)
    float edgeMaskX = smoothstep(0.06, 0.24, vUv.x) * smoothstep(0.94, 0.76, vUv.x);
    float edgeMaskY = smoothstep(0.08, 0.28, vUv.y) * smoothstep(0.88, 0.64, vUv.y);

    // Subtle slow studio luminance breath
    float breath = 0.93 + 0.07 * sin(uTime * 0.42);

    // Restrained cool titanium studio air — zero neon or color cast
    vec3 beamColor = vec3(0.74, 0.78, 0.85);
    float alpha = radial * edgeMaskX * edgeMaskY * uIntensity * breath;

    gl_FragColor = vec4(beamColor, clamp(alpha, 0.0, 0.085));
  }
`;

export function createStudioAtmosphereMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: ATMOSPHERE_VERTEX_SHADER,
    fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uIntensity: { value: 0.085 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

const FLOOR_GRID_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FLOOR_GRID_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    // Subtle dark architectural floor sheen focused around the vehicle plinth bay
    vec2 bayOffset = vWorldPos.xz - vec2(0.85, 0.0);
    float dist = length(bayOffset * vec2(0.45, 0.65));

    // Soft specular floor pool reflecting the overhead softbox
    float floorSheen = exp(-dist * dist * 0.28) * 0.08;

    // Horizon fade to seamless #050507 obsidian void
    float edgeFade = smoothstep(9.5, 2.0, length(vWorldPos.xz));
    float breath = 0.95 + 0.05 * sin(uTime * 0.35);

    vec3 sheenColor = vec3(0.54, 0.58, 0.65) * (floorSheen * breath);
    vec3 finalColor = mix(vec3(0.0196, 0.0196, 0.0274), vec3(0.0196, 0.0196, 0.0274) + sheenColor, edgeFade);

    gl_FragColor = vec4(finalColor, edgeFade * 0.72);
  }
`;

export function createStudioFloorSheenMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: FLOOR_GRID_VERTEX_SHADER,
    fragmentShader: FLOOR_GRID_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
  });
}
