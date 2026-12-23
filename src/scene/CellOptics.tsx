import type { QualityTier } from '../config/quality';
import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as T from 'three';

const FULLSCREEN_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Cinema-grade 4-pass HDR optical pipeline:
 * 1. Main scene renders into MSAA Half-Float HDR buffer (`sceneTarget`).
 * 2. Soft luminance threshold extracts pure HDR light sources (ceiling ring, PDLS+ LEDs, hot cove).
 * 3. True 2-pass Separable 9-tap Gaussian Blur (half-res ping-pong) produces silky,
 *    aliasing-free anamorphic optical halation (zero mipmap blockiness!).
 * 4. Final filmic composite applies AgX tone mapping, subtle photographic S-curve contrast,
 *    gentle edge vignette, and fine cinema grain.
 */
export function CellOptics({ renderFrame, active, tier }: {
  renderFrame: React.RefObject<boolean>; active: boolean; tier: QualityTier;
}) {
  const samples = tier === 'high' ? 4 : 0;
  const compact = tier === 'low';
  const pipe = useMemo(() => {
    const sceneTarget = new T.WebGLRenderTarget(2, 2, {
      samples,
      type: T.HalfFloatType,
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
    });
    const blurA = new T.WebGLRenderTarget(2, 2, {
      type: T.HalfFloatType,
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
    });
    const blurB = new T.WebGLRenderTarget(2, 2, {
      type: T.HalfFloatType,
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
    });

    const orthoCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeo = new T.PlaneGeometry(2, 2);

    // Pass 1: Soft HDR threshold extract (preserves smooth bright ring & LEDs only)
    const extractMat = new T.ShaderMaterial({
      uniforms: {
        tScene: { value: sceneTarget.texture },
      },
      depthTest: false,
      depthWrite: false,
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D tScene;
        void main() {
          vec3 c = texture2D(tScene, vUv).rgb;
          float lum = max(c.r, max(c.g, c.b));
          float soft = smoothstep(1.05, 2.4, lum);
          gl_FragColor = vec4(min(c, vec3(4.5)) * soft, 1.0);
        }
      `,
    });

    // Pass 2 & 3: Separable 9-tap Gaussian blur (reused for H & V passes)
    const blurMat = new T.ShaderMaterial({
      uniforms: {
        tInput: { value: null as T.Texture | null },
        uTexel: { value: new T.Vector2(1 / 512, 1 / 512) },
        uDir: { value: new T.Vector2(1, 0) },
      },
      depthTest: false,
      depthWrite: false,
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D tInput;
        uniform vec2 uTexel;
        uniform vec2 uDir;
        void main() {
          vec2 stepUv = uTexel * uDir * 1.48;
          vec3 acc = texture2D(tInput, vUv).rgb * 0.227027;
          acc += texture2D(tInput, vUv + stepUv * 1.0).rgb * 0.1945946;
          acc += texture2D(tInput, vUv - stepUv * 1.0).rgb * 0.1945946;
          acc += texture2D(tInput, vUv + stepUv * 2.0).rgb * 0.1216216;
          acc += texture2D(tInput, vUv - stepUv * 2.0).rgb * 0.1216216;
          acc += texture2D(tInput, vUv + stepUv * 3.0).rgb * 0.054054;
          acc += texture2D(tInput, vUv - stepUv * 3.0).rgb * 0.054054;
          acc += texture2D(tInput, vUv + stepUv * 4.0).rgb * 0.016216;
          acc += texture2D(tInput, vUv - stepUv * 4.0).rgb * 0.016216;
          gl_FragColor = vec4(acc, 1.0);
        }
      `,
    });

    // Pass 4: Final AgX Filmic Composite + Subtle Photographic Contrast + Grain
    const compositeMat = new T.ShaderMaterial({
      uniforms: {
        tScene: { value: sceneTarget.texture },
        tBloom: { value: blurA.texture },
      },
      depthTest: false,
      depthWrite: false,
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D tScene;
        uniform sampler2D tBloom;

        void main() {
          vec3 source = texture2D(tScene, vUv).rgb;
          vec3 bloom = texture2D(tBloom, vUv).rgb;

          vec3 film = source + bloom * 0.25;

          // Subtle photographic lens vignette preserving edge depth without muddying the top ring
          vec2 centred = (vUv - 0.5) * vec2(1.05, 0.92);
          float edge = dot(centred, centred);
          film *= 1.0 - 0.44 * edge;

          gl_FragColor = vec4(film, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>

          // Gentle cinema S-curve toe for rich velvet obsidian blacks and crisp sculptural highlights
          vec3 c = gl_FragColor.rgb;
          vec3 curved = c * c * (3.0 - 2.0 * c);
          c = mix(c, curved, 0.14);

          // Whisper-fine analog grain to prevent banding in dark concrete gradients
          float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))));
          gl_FragColor.rgb = c + (grain - 0.5) * 0.007;
        }
      `,
    });

    const extractScene = new T.Scene();
    extractScene.add(new T.Mesh(quadGeo, extractMat));

    const blurScene = new T.Scene();
    blurScene.add(new T.Mesh(quadGeo, blurMat));

    const compositeScene = new T.Scene();
    compositeScene.add(new T.Mesh(quadGeo, compositeMat));

    return {
      sceneTarget,
      blurA,
      blurB,
      orthoCam,
      quadGeo,
      extractMat,
      blurMat,
      compositeMat,
      extractScene,
      blurScene,
      compositeScene,
      size: new T.Vector2(),
    };
  }, [samples]);

  useEffect(
    () => () => {
      pipe.sceneTarget.dispose();
      pipe.blurA.dispose();
      pipe.blurB.dispose();
      pipe.quadGeo.dispose();
      pipe.extractMat.dispose();
      pipe.blurMat.dispose();
      pipe.compositeMat.dispose();
    },
    [pipe]
  );

  useFrame(({ gl, scene, camera }) => {
    if (!active && !renderFrame.current) return;
    if (!gl.extensions.has('EXT_color_buffer_float')) {
      gl.render(scene, camera);
      return;
    }

    gl.getDrawingBufferSize(pipe.size);
    const w = Math.max(2, pipe.size.x);
    const h = Math.max(2, pipe.size.y);
    // Reduce bloom fill rate independently of the car and UI.
    const scale = compact ? .22 : .35;
    const bw = Math.max(2, Math.floor(w * scale));
    const bh = Math.max(2, Math.floor(h * scale));

    if (pipe.sceneTarget.width !== w || pipe.sceneTarget.height !== h) {
      pipe.sceneTarget.setSize(w, h);
    }
    if (pipe.blurA.width !== bw || pipe.blurA.height !== bh) {
      pipe.blurA.setSize(bw, bh);
      pipe.blurB.setSize(bw, bh);
    }

    pipe.blurMat.uniforms.uTexel.value.set(1 / bw, 1 / bh);

    // 1. Render main 3D scene to HDR MSAA target
    gl.setRenderTarget(pipe.sceneTarget);
    gl.render(scene, camera);

    // 2. Extract HDR bloom highlights into half-res blurA
    gl.setRenderTarget(pipe.blurA);
    gl.render(pipe.extractScene, pipe.orthoCam);

    // 3. Two separable Gaussian blur passes (wide silky optical glow)
    for (let iter = 0; iter < (compact ? 1 : 2); iter++) {
      pipe.blurMat.uniforms.tInput.value = pipe.blurA.texture;
      pipe.blurMat.uniforms.uDir.value.set(1, 0);
      gl.setRenderTarget(pipe.blurB);
      gl.render(pipe.blurScene, pipe.orthoCam);

      pipe.blurMat.uniforms.tInput.value = pipe.blurB.texture;
      pipe.blurMat.uniforms.uDir.value.set(0, 1);
      gl.setRenderTarget(pipe.blurA);
      gl.render(pipe.blurScene, pipe.orthoCam);
    }

    // 4. Composite final AgX cinema image to screen
    gl.setRenderTarget(null);
    gl.render(pipe.compositeScene, pipe.orthoCam);
  }, 1);

  return null;
}
