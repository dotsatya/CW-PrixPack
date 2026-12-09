"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  CORRIDOR_CURVE,
  TRUCK_STOP_A,
  TRUCK_STOP_A_S,
  TRUCK_STOP_B,
  TRUCK_STOP_B_S,
  getRouteFillProgress,
} from "./journeyPath";

interface HighwayEnvironmentProps {
  dampedProgressRef: React.MutableRefObject<number>;
  isMobile?: boolean;
}

/** Builds a flat extruded road ribbon BufferGeometry along a 3D curve. */
function buildRoadRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  width: number,
  segments: number,
  yOffset = 0.01
): THREE.BufferGeometry {
  const halfW = width / 2;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const pt = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, pt);
    curve.getTangentAt(t, tangent).normalize();
    normal.crossVectors(tangent, up).normalize();

    const lx = pt.x - normal.x * halfW;
    const lz = pt.z - normal.z * halfW;
    const rx = pt.x + normal.x * halfW;
    const rz = pt.z + normal.z * halfW;

    positions.push(lx, pt.y + yOffset, lz, rx, pt.y + yOffset, rz);
    uvs.push(0, t * 20, 1, t * 20);

    if (i < segments) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Architectural person standing cleanly on the truck-stop handoff island,
 * with forward-angled forearms so parcels sit in front of hands (no clipping).
 */
function StationPerson({
  position,
  rotationY = 0,
  coatColor = "#1f2723",
  accentVest = false,
}: {
  position: [number, number, number];
  rotationY?: number;
  coatColor?: string;
  accentVest?: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Boots / legs */}
      <mesh position={[-0.085, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.068, 0.66, 4, 8]} />
        <meshStandardMaterial color="#161a18" roughness={0.86} />
      </mesh>
      <mesh position={[0.085, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.068, 0.66, 4, 8]} />
        <meshStandardMaterial color="#161a18" roughness={0.86} />
      </mesh>

      {/* Torso / jacket */}
      <mesh position={[0, 1.08, 0]} castShadow>
        <capsuleGeometry args={[0.155, 0.44, 6, 10]} />
        <meshStandardMaterial color={coatColor} roughness={0.78} />
      </mesh>

      {/* Subtle hi-vis stripe on driver / station vest */}
      {accentVest ? (
        <mesh position={[0, 1.1, 0]}>
          <cylinderGeometry args={[0.162, 0.162, 0.13, 12]} />
          <meshStandardMaterial
            color="#27d968"
            emissive="#27d968"
            emissiveIntensity={0.18}
            roughness={0.55}
          />
        </mesh>
      ) : null}

      {/* Articulated left & right arms extended slightly forward (+Z local) for handoff */}
      {[-0.21, 0.21].map((armX, i) => (
        <group key={i} position={[armX, 1.24, 0.04]} rotation={[-0.55, 0, 0]}>
          <mesh position={[0, -0.18, 0.06]} castShadow>
            <capsuleGeometry args={[0.052, 0.34, 4, 8]} />
            <meshStandardMaterial color={coatColor} roughness={0.8} />
          </mesh>
          <mesh position={[0, -0.37, 0.16]}>
            <sphereGeometry args={[0.048, 8, 8]} />
            <meshStandardMaterial color="#b99379" roughness={0.75} />
          </mesh>
        </group>
      ))}

      {/* Head */}
      <mesh position={[0, 1.56, 0]} castShadow>
        <sphereGeometry args={[0.112, 12, 10]} />
        <meshStandardMaterial color="#b99379" roughness={0.7} />
      </mesh>
      {/* Cap */}
      <mesh position={[0, 1.63, 0.02]}>
        <cylinderGeometry args={[0.112, 0.118, 0.06, 12]} />
        <meshStandardMaterial color="#121614" roughness={0.8} />
      </mesh>
    </group>
  );
}

/** Realistic Truck-Stop Architecture (Canopy, Building, Fuel Islands, Handoff Curb). */
function TruckStopStation({
  buildingPos,
  canopyPos,
  bayOrigin,
  isDestination = false,
  isMobile = false,
}: {
  buildingPos: THREE.Vector3;
  canopyPos: THREE.Vector3;
  bayOrigin: THREE.Vector3;
  isDestination?: boolean;
  isMobile?: boolean;
}) {
  return (
    <group>
      {/* Concrete truck-stop apron covering fuel canopy + bay + handoff island */}
      <mesh
        position={[canopyPos.x, 0.018, canopyPos.z + 3.6]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[22, 14]} />
        <meshStandardMaterial color="#191e1b" roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Raised concrete passenger-side handoff island right beside the parked truck */}
      <mesh
        position={[canopyPos.x + 0.6, 0.04, -0.15]}
        receiveShadow
      >
        <boxGeometry args={[10.5, 0.08, 1.75]} />
        <meshStandardMaterial color="#232925" roughness={0.88} metalness={0.05} />
      </mesh>
      {/* Safety bollards at ends of handoff island */}
      {[-4.6, 4.6].map((bx, i) => (
        <mesh key={i} position={[canopyPos.x + 0.6 + bx, 0.45, -0.15]}>
          <cylinderGeometry args={[0.075, 0.085, 0.78, 10]} />
          <meshStandardMaterial color="#303832" metalness={0.5} roughness={0.45} />
        </mesh>
      ))}

      {/* Painted parking bay lines around the straight truck-stop bay (z = -2.5) */}
      {[-1.35, 1.35].map((zOff, i) => (
        <mesh
          key={i}
          position={[bayOrigin.x - 2.0, 0.025, bayOrigin.z + zOff]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[12.4, 0.1]} />
          <meshStandardMaterial
            color={isDestination ? "#27d968" : "#c7ceca"}
            emissive={isDestination ? "#27d968" : "#000000"}
            emissiveIntensity={isDestination ? 0.18 : 0}
            roughness={0.75}
          />
        </mesh>
      ))}

      {/* Overhead illuminated fuel/handoff canopy */}
      <group position={[canopyPos.x, 0, canopyPos.z]}>
        {/* Canopy roof fascia & soffit */}
        <mesh position={[0, 4.15, 0]} castShadow={!isMobile} receiveShadow>
          <boxGeometry args={[14.0, 0.44, 5.4]} />
          <meshStandardMaterial color="#171d19" roughness={0.52} metalness={0.42} />
        </mesh>
        {/* Restrained green architectural fascia accent */}
        <mesh position={[0, 4.16, 2.715]}>
          <boxGeometry args={[14.02, 0.085, 0.03]} />
          <meshStandardMaterial
            color="#27d968"
            emissive="#27d968"
            emissiveIntensity={0.35}
            roughness={0.38}
          />
        </mesh>
        {/* Recessed soffit ceiling light panels */}
        {[-4.0, 0, 4.0].map((xOff, i) => (
          <mesh key={i} position={[xOff, 3.92, 0]}>
            <boxGeometry args={[2.2, 0.02, 1.0]} />
            <meshStandardMaterial
              color="#fff6e6"
              emissive="#ffefd2"
              emissiveIntensity={1.8}
            />
          </mesh>
        ))}

        {/* Steel structural columns & fuel pump islands beneath canopy */}
        {[-4.2, 0, 4.2].map((cx, i) => (
          <group key={i} position={[cx, 0, 0]}>
            <mesh position={[0, 2.0, 0]} castShadow={!isMobile}>
              <boxGeometry args={[0.26, 4.0, 0.26]} />
              <meshStandardMaterial color="#252c28" metalness={0.62} roughness={0.36} />
            </mesh>
            {/* Concrete fuel dispenser plinth & dispenser unit */}
            <mesh position={[0, 0.1, 0]}>
              <boxGeometry args={[1.1, 0.2, 0.75]} />
              <meshStandardMaterial color="#242a26" roughness={0.85} />
            </mesh>
            <mesh position={[0.38, 0.75, 0]}>
              <boxGeometry args={[0.42, 1.15, 0.44]} />
              <meshStandardMaterial color="#1b221e" metalness={0.4} roughness={0.48} />
            </mesh>
          </group>
        ))}

        {/* Warm canopy downlight illuminating truck & handoff island */}
        <pointLight
          position={[0, 3.8, 3.4]}
          color="#ffedd0"
          intensity={isMobile ? 18 : 26}
          distance={20}
          decay={2}
        />
      </group>

      {/* Architectural Truck-Stop Station Building with Mullioned Glass Storefront */}
      <group position={[buildingPos.x, 0, buildingPos.z]}>
        <mesh position={[0, 1.9, 0]} castShadow={!isMobile} receiveShadow>
          <boxGeometry args={[13.2, 3.8, 4.4]} />
          <meshStandardMaterial color="#131815" roughness={0.84} metalness={0.14} />
        </mesh>
        <mesh position={[0, 3.88, 0]}>
          <boxGeometry args={[13.5, 0.18, 4.7]} />
          <meshStandardMaterial color="#1d2420" roughness={0.55} metalness={0.38} />
        </mesh>

        {/* Recessed glass storefront bay with dark steel mullions */}
        <mesh position={[0, 1.45, 2.21]}>
          <boxGeometry args={[9.2, 1.9, 0.04]} />
          <meshStandardMaterial
            color="#3d3528"
            emissive="#d99a4e"
            emissiveIntensity={0.45}
            roughness={0.22}
            metalness={0.15}
          />
        </mesh>
        {[-4.6, -2.3, 0, 2.3, 4.6].map((mx, i) => (
          <mesh key={i} position={[mx, 1.45, 2.24]}>
            <boxGeometry args={[0.1, 1.96, 0.06]} />
            <meshStandardMaterial color="#141916" metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
        {/* Horizontal transom bar */}
        <mesh position={[0, 1.95, 2.24]}>
          <boxGeometry args={[9.3, 0.08, 0.06]} />
          <meshStandardMaterial color="#141916" metalness={0.5} roughness={0.4} />
        </mesh>

        {/* Entrance canopy overhang */}
        <mesh position={[0, 2.55, 2.72]}>
          <boxGeometry args={[9.8, 0.14, 1.05]} />
          <meshStandardMaterial color="#1c231f" metalness={0.48} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Full 3D Highway Environment:
 * Extruded asphalt roadway, shoulders, instanced lane dashes, light poles,
 * distant low treeline ridges (pushed far back so they never block camera),
 * Truck Stops A & B, and restrained corridor route filament.
 */
export function HighwayEnvironment({
  dampedProgressRef,
  isMobile = false,
}: HighwayEnvironmentProps) {
  const laneDashRef = useRef<THREE.InstancedMesh>(null);
  const poleRef = useRef<THREE.InstancedMesh>(null);
  const bgTreeRef = useRef<THREE.InstancedMesh>(null);
  const routeIndicatorRef = useRef<THREE.Mesh>(null);

  const roadGeo = useMemo(
    () => buildRoadRibbonGeometry(CORRIDOR_CURVE, 4.8, isMobile ? 96 : 160, 0.015),
    [isMobile]
  );
  const shoulderGeo = useMemo(
    () => buildRoadRibbonGeometry(CORRIDOR_CURVE, 6.6, isMobile ? 80 : 128, 0.005),
    [isMobile]
  );

  const routeCurve = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const s = THREE.MathUtils.lerp(TRUCK_STOP_A_S, TRUCK_STOP_B_S, i / steps);
      const p = CORRIDOR_CURVE.getPointAt(s);
      p.y += 0.055;
      pts.push(p);
    }
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  const routeTubeGeo = useMemo(
    () => new THREE.TubeGeometry(routeCurve, 72, 0.04, 6, false),
    [routeCurve]
  );

  const dashCount = isMobile ? 36 : 58;
  const poleCount = isMobile ? 6 : 9;
  const bgTreeCount = isMobile ? 16 : 30;

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const pt = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);

    if (laneDashRef.current) {
      for (let i = 0; i < dashCount; i++) {
        const s = (i + 0.5) / dashCount;
        CORRIDOR_CURVE.getPointAt(s, pt);
        CORRIDOR_CURVE.getTangentAt(s, tangent).normalize();
        dummy.position.set(pt.x, 0.025, pt.z);
        dummy.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        laneDashRef.current.setMatrixAt(i, dummy.matrix);
      }
      laneDashRef.current.instanceMatrix.needsUpdate = true;
    }

    if (poleRef.current) {
      for (let i = 0; i < poleCount; i++) {
        const s = 0.08 + (i / (poleCount - 1)) * 0.84;
        CORRIDOR_CURVE.getPointAt(s, pt);
        CORRIDOR_CURVE.getTangentAt(s, tangent).normalize();
        normal.crossVectors(tangent, up).normalize();
        // Place light poles strictly on the north (-Z) shoulder so they never cross the camera
        dummy.position.set(
          pt.x + normal.x * 4.2,
          2.6,
          pt.z + normal.z * 4.2
        );
        dummy.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        poleRef.current.setMatrixAt(i, dummy.matrix);
      }
      poleRef.current.instanceMatrix.needsUpdate = true;
    }

    if (bgTreeRef.current) {
      for (let i = 0; i < bgTreeCount; i++) {
        const x = -46 + (i / (bgTreeCount - 1)) * 102;
        const z = -22 - ((i * 29) % 14); // Strictly far north horizon behind buildings/highway
        const s = 0.85 + ((i * 17) % 6) * 0.16;
        dummy.position.set(x, 1.4 * s, z);
        dummy.rotation.set(0, (i * 0.9) % (Math.PI * 2), 0);
        dummy.scale.set(s * 1.15, s, s * 1.15);
        dummy.updateMatrix();
        bgTreeRef.current.setMatrixAt(i, dummy.matrix);
      }
      bgTreeRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [dashCount, poleCount, bgTreeCount]);

  useEffect(() => {
    return () => {
      roadGeo.dispose();
      shoulderGeo.dispose();
      routeTubeGeo.dispose();
    };
  }, [roadGeo, shoulderGeo, routeTubeGeo]);

  useFrame(() => {
    if (!routeIndicatorRef.current) return;
    const fill = getRouteFillProgress(dampedProgressRef.current);
    const totalIndices = routeTubeGeo.index ? routeTubeGeo.index.count : 0;
    const ringIndices = 36;
    const drawCount =
      Math.floor((totalIndices * fill) / ringIndices) * ringIndices;
    routeTubeGeo.setDrawRange(0, drawCount);
  });

  return (
    <group>
      {/* Nocturnal terrain floor */}
      <mesh
        position={[4, 0, -4]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 140]} />
        <meshStandardMaterial color="#0b0e0c" roughness={0.96} metalness={0.02} />
      </mesh>

      {/* Gravel highway shoulders */}
      <mesh geometry={shoulderGeo} receiveShadow>
        <meshStandardMaterial color="#131714" roughness={0.95} metalness={0.02} />
      </mesh>

      {/* Dark asphalt highway surface */}
      <mesh geometry={roadGeo} receiveShadow>
        <meshStandardMaterial color="#181d1a" roughness={0.86} metalness={0.08} />
      </mesh>

      {/* Restrained muted green route filament */}
      <mesh ref={routeIndicatorRef} geometry={routeTubeGeo}>
        <meshStandardMaterial
          color="#27d968"
          emissive="#27d968"
          emissiveIntensity={0.42}
          transparent
          opacity={0.76}
          roughness={0.4}
        />
      </mesh>

      {/* Dashed highway lane markings */}
      <instancedMesh ref={laneDashRef} args={[undefined, undefined, dashCount]}>
        <boxGeometry args={[0.1, 0.01, 0.72]} />
        <meshStandardMaterial color="#b4bcb7" roughness={0.75} />
      </instancedMesh>

      {/* Highway light poles along north shoulder */}
      <instancedMesh ref={poleRef} args={[undefined, undefined, poleCount]}>
        <cylinderGeometry args={[0.055, 0.08, 5.2, 8]} />
        <meshStandardMaterial color="#272e2a" metalness={0.65} roughness={0.4} />
      </instancedMesh>

      {/* Soft horizon treeline silhouettes strictly behind the corridor (never blocking camera) */}
      <instancedMesh ref={bgTreeRef} args={[undefined, undefined, bgTreeCount]}>
        <dodecahedronGeometry args={[1.6, 0]} />
        <meshStandardMaterial color="#0c120e" roughness={0.95} />
      </instancedMesh>

      {/* Highway overhead pool lights */}
      <pointLight
        position={[7, 5.5, 1.5]}
        color="#d7ece0"
        intensity={isMobile ? 12 : 18}
        distance={26}
        decay={2}
      />
      <pointLight
        position={[20, 5.5, -1.5]}
        color="#d7ece0"
        intensity={isMobile ? 10 : 15}
        distance={24}
        decay={2}
      />

      {/* TRUCK STOP A (Origin Handoff) */}
      <TruckStopStation
        buildingPos={TRUCK_STOP_A.buildingPos}
        canopyPos={TRUCK_STOP_A.canopyPos}
        bayOrigin={TRUCK_STOP_A.bayOrigin}
        isMobile={isMobile}
      />
      {/* Shipper standing on concrete island facing driver & bay */}
      <StationPerson
        position={[
          TRUCK_STOP_A.shipperPos.x,
          TRUCK_STOP_A.shipperPos.y,
          TRUCK_STOP_A.shipperPos.z,
        ]}
        rotationY={Math.PI + 0.42}
        coatColor="#2c332f"
      />
      {/* Driver standing beside open cargo bay facing toward bay/shipper */}
      <StationPerson
        position={[
          TRUCK_STOP_A.driverPos.x,
          TRUCK_STOP_A.driverPos.y,
          TRUCK_STOP_A.driverPos.z,
        ]}
        rotationY={-Math.PI * 0.58}
        coatColor="#1b221e"
        accentVest
      />

      {/* TRUCK STOP B (Destination Handoff) */}
      <TruckStopStation
        buildingPos={TRUCK_STOP_B.buildingPos}
        canopyPos={TRUCK_STOP_B.canopyPos}
        bayOrigin={TRUCK_STOP_B.bayOrigin}
        isDestination
        isMobile={isMobile}
      />
      {/* Receiving driver/person on Stop B concrete island facing driver & bay */}
      <StationPerson
        position={[
          TRUCK_STOP_B.receiverPos.x,
          TRUCK_STOP_B.receiverPos.y,
          TRUCK_STOP_B.receiverPos.z,
        ]}
        rotationY={Math.PI + 0.42}
        coatColor="#252e29"
        accentVest
      />
      {/* Driver stepping beside Stop B cargo bay */}
      <StationPerson
        position={[
          TRUCK_STOP_B.driverPos.x,
          TRUCK_STOP_B.driverPos.y,
          TRUCK_STOP_B.driverPos.z,
        ]}
        rotationY={-Math.PI * 0.58}
        coatColor="#1b221e"
        accentVest
      />
    </group>
  );
}
