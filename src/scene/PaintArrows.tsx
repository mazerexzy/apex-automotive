import { useContext, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as T from 'three';
import { PaintControls } from '../components/hero/PaintSelector';
import { CellPalette } from './CellPalette';

const profile = new T.Shape();
profile.moveTo(-.24, .46);
profile.lineTo(-.035, .46);
profile.lineTo(.25, 0);
profile.lineTo(-.035, -.46);
profile.lineTo(-.24, -.46);
profile.lineTo(.022, 0);
profile.closePath();
const bevel = { depth: .14, bevelSize: .018, bevelThickness: .025, bevelSegments: 3 };

function Chevron({ dir, reduced }: { dir: -1 | 1; reduced: boolean }) {
  const controls = useContext(PaintControls);
  const { accent } = useContext(CellPalette);
  const anchor = useRef<T.Group>(null);
  const metal = useRef<T.MeshStandardMaterial>(null);
  const trim = useRef<T.MeshBasicMaterial>(null);
  const camera = useThree(state => state.camera);
  const canvas = useThree(state => state.gl.domElement);
  const target = useMemo(() => ({ x: 0, y: 0, height: 0, hover: 0, press: 0 }), []);
  const button = useRef<HTMLButtonElement | null>(null);

  // Measure only on resize. The native buttons own touch, focus and keyboard input.
  useLayoutEffect(() => {
    const element = controls?.current?.querySelector<HTMLButtonElement>(dir < 0 ? '.paint-prev' : '.paint-next');
    if (!element) return;
    button.current = element;
    const measure = () => {
      const rect = element.getBoundingClientRect();
      const bounds = canvas.getBoundingClientRect();
      target.x = (rect.left + rect.width / 2 - bounds.left) / bounds.width;
      target.y = (rect.top + rect.height / 2 - bounds.top) / bounds.height;
      target.height = rect.height * .65 / bounds.height;
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    observer.observe(canvas);
    measure();
    return () => observer.disconnect();
  }, [controls, canvas, target, dir]);

  // Follow the final off-axis projection, including the opening camera move.
  useFrame(({ clock }, dt) => {
    const root = anchor.current;
    if (!root || !button.current) return;
    const k = reduced ? 1 : 1 - Math.exp(-dt * 14);
    target.hover += (Number(button.current.matches(':hover, :focus-visible')) - target.hover) * k;
    target.press += (Number(button.current.matches(':active')) - target.press) * k;
    const { x, y, height, hover, press } = target;
    const drift = reduced ? 0 : .045 * Math.sin(clock.elapsedTime * 2.6);
    const depth = .8;
    const h = 2 * depth * height / camera.projectionMatrix.elements[5];
    camera.updateMatrixWorld();
    const pos = root.position.set(x * 2 - 1, 1 - y * 2, 0).applyMatrix4(camera.projectionMatrixInverse);
    pos.multiplyScalar(-depth / pos.z);
    pos.x += dir * (drift + hover * .12) * h;
    pos.applyMatrix4(camera.matrixWorld);
    root.quaternion.copy(camera.quaternion);
    root.rotateY(dir * (.055 - .34 * hover + drift));
    if (dir < 0) root.rotateZ(Math.PI);
    root.scale.setScalar(h * (1 + hover * .13 - press * .19));
    trim.current?.color.copy(accent.value).multiplyScalar(2.8 + hover * 2);
    if (metal.current) metal.current.emissiveIntensity = 1.12 + hover * .55;
  }, .5);

  return (
    <group ref={anchor}>
      <mesh layers-mask={2}>
        <extrudeGeometry args={[profile, bevel]} />
        <meshStandardMaterial ref={metal} attach="material-0" metalness={.55} roughness={.22}
          color="#e0e7ee" emissive="#e9f3ff" fog={false} />
        <meshStandardMaterial attach="material-1" metalness={.84} roughness={.2} color="#929fae" />
      </mesh>
      <mesh layers-mask={2} position={[-.02, 0, -.061]}>
        <extrudeGeometry args={[profile, { ...bevel, depth: .034 }]} />
        <meshBasicMaterial ref={trim} fog={false} />
      </mesh>
    </group>
  );
}

export function PaintArrows({ reduced }: { reduced: boolean }) {
  const controls = useContext(PaintControls);
  const camera = useThree(state => state.camera);
  // Keep the chevrons out of the floor reflector's virtual camera.
  useLayoutEffect(() => {
    if (!controls) return;
    camera.layers.enable(1);
    return () => camera.layers.disable(1);
  }, [camera, controls]);
  return controls && <>
    <Chevron dir={-1} reduced={reduced} />
    <Chevron dir={1} reduced={reduced} />
  </>;
}
