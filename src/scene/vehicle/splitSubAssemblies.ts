import * as THREE from 'three';

/**
 * Cleanly partitions an indexed or non-indexed BufferGeometry into two new
 * BufferGeometries using a triangle centroid predicate in car/world space.
 * Preserves all vertex attributes (position, normal, uv, tangent, etc.) with
 * compact vertex remapping and zero distortion.
 */
function partitionGeometryByCentroid(
  geometry: THREE.BufferGeometry,
  toCarMatrix: THREE.Matrix4,
  predicate: (centroid: THREE.Vector3) => boolean
): { match: THREE.BufferGeometry | null; rest: THREE.BufferGeometry | null } {
  const posAttr = geometry.getAttribute('position');
  if (!posAttr) return { match: null, rest: null };

  const indexAttr = geometry.getIndex();
  const triCount = indexAttr ? Math.floor(indexAttr.count / 3) : Math.floor(posAttr.count / 3);

  const matchIndices: number[] = [];
  const restIndices: number[] = [];

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const centroid = new THREE.Vector3();

  for (let t = 0; t < triCount; t++) {
    const i0 = indexAttr ? indexAttr.getX(t * 3) : t * 3;
    const i1 = indexAttr ? indexAttr.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = indexAttr ? indexAttr.getX(t * 3 + 2) : t * 3 + 2;

    vA.fromBufferAttribute(posAttr, i0).applyMatrix4(toCarMatrix);
    vB.fromBufferAttribute(posAttr, i1).applyMatrix4(toCarMatrix);
    vC.fromBufferAttribute(posAttr, i2).applyMatrix4(toCarMatrix);

    centroid
      .set(
        (vA.x + vB.x + vC.x) / 3,
        (vA.y + vB.y + vC.y) / 3,
        (vA.z + vB.z + vC.z) / 3
      );

    if (predicate(centroid)) {
      matchIndices.push(i0, i1, i2);
    } else {
      restIndices.push(i0, i1, i2);
    }
  }

  const buildSubGeometry = (triIndices: number[]): THREE.BufferGeometry | null => {
    if (triIndices.length === 0) return null;

    const remap = new Map<number, number>();
    const compactOldIndices: number[] = [];
    const nextIndices = new Uint32Array(triIndices.length);

    for (let i = 0; i < triIndices.length; i++) {
      const oldIdx = triIndices[i];
      let newIdx = remap.get(oldIdx);
      if (newIdx === undefined) {
        newIdx = compactOldIndices.length;
        remap.set(oldIdx, newIdx);
        compactOldIndices.push(oldIdx);
      }
      nextIndices[i] = newIdx;
    }

    const out = new THREE.BufferGeometry();
    const vertexCount = compactOldIndices.length;

    for (const [attrName, attr] of Object.entries(geometry.attributes)) {
      if (!(attr instanceof THREE.BufferAttribute)) continue;
      const itemSize = attr.itemSize;
      const TypedArrayCtor = attr.array.constructor as new (len: number) => THREE.TypedArray;
      const newArray = new TypedArrayCtor(vertexCount * itemSize);

      for (let v = 0; v < vertexCount; v++) {
        const srcV = compactOldIndices[v];
        const srcOffset = srcV * itemSize;
        const dstOffset = v * itemSize;
        for (let k = 0; k < itemSize; k++) {
          newArray[dstOffset + k] = attr.array[srcOffset + k];
        }
      }

      out.setAttribute(attrName, new THREE.BufferAttribute(newArray, itemSize, attr.normalized));
    }

    if (vertexCount < 65535) {
      out.setIndex(new THREE.BufferAttribute(new Uint16Array(nextIndices), 1));
    } else {
      out.setIndex(new THREE.BufferAttribute(nextIndices, 1));
    }

    out.computeBoundingBox();
    out.computeBoundingSphere();
    return out;
  };

  return {
    match: buildSubGeometry(matchIndices),
    rest: buildSubGeometry(restIndices),
  };
}

function splitMeshNode(
  mesh: THREE.Mesh,
  rootInverse: THREE.Matrix4,
  predicate: (centroid: THREE.Vector3) => boolean,
  matchName: string,
  restName: string
): { matchMesh: THREE.Mesh | null; restMesh: THREE.Mesh | null } {
  const parent = mesh.parent;
  if (!parent) return { matchMesh: null, restMesh: null };

  const toCarMatrix = new THREE.Matrix4().multiplyMatrices(rootInverse, mesh.matrixWorld);
  const { match, rest } = partitionGeometryByCentroid(mesh.geometry, toCarMatrix, predicate);

  if (!match || !rest) {
    match?.dispose();
    rest?.dispose();
    return { matchMesh: match ? mesh : null, restMesh: rest ? mesh : null };
  }

  const createReplacement = (geom: THREE.BufferGeometry, name: string) => {
    const m = new THREE.Mesh(geom, mesh.material);
    m.name = name;
    m.position.copy(mesh.position);
    m.quaternion.copy(mesh.quaternion);
    m.scale.copy(mesh.scale);
    m.castShadow = mesh.castShadow;
    m.receiveShadow = mesh.receiveShadow;
    return m;
  };

  const matchMesh = createReplacement(match, matchName);
  const restMesh = createReplacement(rest, restName);

  parent.add(matchMesh);
  parent.add(restMesh);
  parent.remove(mesh);

  return { matchMesh, restMesh };
}

export interface SplitSubAssembliesResult {
  disposableGeometries: THREE.BufferGeometry[];
  rearLeftParts: {
    tire: THREE.Object3D[];
    rim: THREE.Object3D[];
    disc: THREE.Object3D[];
    caliper: THREE.Object3D[];
  };
  rearRightParts: {
    tire: THREE.Object3D[];
    rim: THREE.Object3D[];
    disc: THREE.Object3D[];
    caliper: THREE.Object3D[];
  };
  upperWingAero: THREE.Object3D[];
  lowerAeroPackage: THREE.Object3D[];
  wingBadges: THREE.Object3D[];
  bodyBadges: THREE.Object3D[];
}

function classifyRearWheelLayer(materialName: string): 'tire' | 'rim' | 'disc' | 'caliper' {
  if (materialName === 'Material_Tire_Static') return 'tire';
  if (materialName === 'Material_Rim_Primary' || materialName === 'Material_Rim_Centerlock') {
    return 'rim';
  }
  if (materialName === 'Material_Disc_Static') return 'disc';
  return 'caliper';
}

/**
 * Splits combined GLB multi-side / multi-zone meshes into exact, physically separable
 * sub-assemblies for Stage 5 Exploded View:
 * 1. `Wheel_R` (combined left + right rear wheels with 8 material primitives) ->
 *    true symmetrical Rear-Left (+X driver) and Rear-Right (-X passenger) layered
 *    Tire / Forged Rim / Brake Rotor / Guards Red Caliper sub-meshes.
 * 2. `Aero_Parts_Dynamic` (combined swan-neck wing stanchions + lower splitter/diffuser) ->
 *    separate `Aero_Wing_Upper` (moves with Node_Wind_DRS) and `Aero_Lower_Package`.
 * 3. `Exterior_Badges` -> keeps wing endplate badges locked to the floating rear wing.
 */
export function splitPorscheSubAssemblies(vehicleRoot: THREE.Object3D): SplitSubAssembliesResult {
  vehicleRoot.updateMatrixWorld(true);
  const rootInverse = vehicleRoot.matrixWorld.clone().invert();

  const result: SplitSubAssembliesResult = {
    disposableGeometries: [],
    rearLeftParts: { tire: [], rim: [], disc: [], caliper: [] },
    rearRightParts: { tire: [], rim: [], disc: [], caliper: [] },
    upperWingAero: [],
    lowerAeroPackage: [],
    wingBadges: [],
    bodyBadges: [],
  };

  // 1. Symmetrical Rear-Wheel 4-layer split (Wheel_R)
  const wheelR = vehicleRoot.getObjectByName('Wheel_R');
  if (wheelR) {
    const rearMeshes: THREE.Mesh[] = [];
    wheelR.traverse((obj) => {
      if (obj instanceof THREE.Mesh) rearMeshes.push(obj);
    });

    rearMeshes.forEach((mesh, idx) => {
      const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
      const matName = mat?.name || '';
      const layer = classifyRearWheelLayer(matName);

      // +X is driver-left (facing Hero camera), -X is passenger-right
      const { matchMesh: plusXMesh, restMesh: minusXMesh } = splitMeshNode(
        mesh,
        rootInverse,
        (c) => c.x >= 0,
        `Wheel_RL_${layer}_${idx}`,
        `Wheel_RR_${layer}_${idx}`
      );

      if (plusXMesh) {
        if (plusXMesh !== mesh) result.disposableGeometries.push(plusXMesh.geometry);
        result.rearLeftParts[layer].push(plusXMesh);
      }
      if (minusXMesh) {
        if (minusXMesh !== mesh) result.disposableGeometries.push(minusXMesh.geometry);
        result.rearRightParts[layer].push(minusXMesh);
      }
    });
  }

  // 2. Separate Upper Swan-Neck Wing Stanchions & Endplates from Lower Splitter/Diffuser
  const aeroNode = vehicleRoot.getObjectByName('Aero_Parts_Dynamic');
  if (aeroNode) {
    const aeroMeshes: THREE.Mesh[] = [];
    aeroNode.traverse((obj) => {
      if (obj instanceof THREE.Mesh) aeroMeshes.push(obj);
    });

    aeroMeshes.forEach((mesh, idx) => {
      const { matchMesh: wingMesh, restMesh: lowerMesh } = splitMeshNode(
        mesh,
        rootInverse,
        (c) => c.y >= 0.85 && c.z <= -1.42,
        `Aero_Wing_Upper_${idx}`,
        `Aero_Lower_Package_${idx}`
      );
      if (wingMesh) {
        if (wingMesh !== mesh) result.disposableGeometries.push(wingMesh.geometry);
        result.upperWingAero.push(wingMesh);
      }
      if (lowerMesh) {
        if (lowerMesh !== mesh) result.disposableGeometries.push(lowerMesh.geometry);
        result.lowerAeroPackage.push(lowerMesh);
      }
    });
  }

  // 3. Separate Rear Wing Badges from Body Badges so no emblem floats detached
  const badgesNode = vehicleRoot.getObjectByName('Exterior_Badges');
  if (badgesNode) {
    const badgeMeshes: THREE.Mesh[] = [];
    badgesNode.traverse((obj) => {
      if (obj instanceof THREE.Mesh) badgeMeshes.push(obj);
    });

    badgeMeshes.forEach((mesh, idx) => {
      const { matchMesh: wingBadge, restMesh: bodyBadge } = splitMeshNode(
        mesh,
        rootInverse,
        (c) => c.y >= 0.85 && c.z <= -1.42,
        `Exterior_Badges_Wing_${idx}`,
        `Exterior_Badges_Body_${idx}`
      );
      if (wingBadge) {
        if (wingBadge !== mesh) result.disposableGeometries.push(wingBadge.geometry);
        result.wingBadges.push(wingBadge);
      }
      if (bodyBadge) {
        if (bodyBadge !== mesh) result.disposableGeometries.push(bodyBadge.geometry);
        result.bodyBadges.push(bodyBadge);
      }
    });
  }

  vehicleRoot.updateMatrixWorld(true);
  return result;
}
