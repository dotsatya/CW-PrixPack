"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TRUCK_STOP_A, TRUCK_STOP_B, smoothstep } from "./journeyPath";

interface DeliveryPackageProps {
  dampedProgressRef: React.MutableRefObject<number>;
  cargoBayWorldPosRef: React.MutableRefObject<THREE.Vector3>;
  truckHeadingRef: React.MutableRefObject<number>;
}

const tempPos = new THREE.Vector3();
const tempStart = new THREE.Vector3();
const tempMid = new THREE.Vector3();
const tempEnd = new THREE.Vector3();

/**
 * Exact hand-held world coordinates in front of Shipper (Stop A) and Receiver (Stop B),
 * offset cleanly forward along each person's facing direction so the box NEVER clips inside them.
 */
const STOP_A_SHIPPER_HANDS = new THREE.Vector3(
  TRUCK_STOP_A.shipperPos.x - 0.18,
  1.06,
  TRUCK_STOP_A.shipperPos.z - 0.4
);

const STOP_A_DRIVER_HANDS = new THREE.Vector3(
  TRUCK_STOP_A.driverPos.x - 0.44,
  1.06,
  TRUCK_STOP_A.driverPos.z - 0.14
);

const STOP_B_DRIVER_HANDS = new THREE.Vector3(
  TRUCK_STOP_B.driverPos.x - 0.44,
  1.06,
  TRUCK_STOP_B.driverPos.z - 0.14
);

const STOP_B_RECEIVER_HANDS = new THREE.Vector3(
  TRUCK_STOP_B.receiverPos.x - 0.18,
  1.06,
  TRUCK_STOP_B.receiverPos.z - 0.4
);

/**
 * Independent 3D cardboard delivery parcel.
 * Locked 1:1 to `cargoBayWorldPosRef` while aboard the moving truck (zero lag),
 * and smoothly passed via extended hands at both truck stops.
 */
export function DeliveryPackage({
  dampedProgressRef,
  cargoBayWorldPosRef,
  truckHeadingRef,
}: DeliveryPackageProps) {
  const packageRef = useRef<THREE.Group>(null);

  useFrame(() => {
    const pkg = packageRef.current;
    if (!pkg) return;

    const p = dampedProgressRef.current;
    let rotY = 0;
    let scale = 1;

    if (p < 0.21) {
      // Scene 1: Held cleanly in front of the shipper on the Stop A concrete island
      tempPos.copy(STOP_A_SHIPPER_HANDS);
      rotY = 0.08;
    } else if (p < 0.27) {
      // Scene 2a: Shipper hands package to driver at Truck Stop A
      const t = smoothstep(0.21, 0.27, p);
      tempPos.copy(STOP_A_SHIPPER_HANDS).lerp(STOP_A_DRIVER_HANDS, t);
      tempPos.y += Math.sin(t * Math.PI) * 0.14;
      rotY = THREE.MathUtils.lerp(0.08, 0, t);
    } else if (p < 0.33) {
      // Scene 2b: Driver places package cleanly into the open side cargo bay
      const t = smoothstep(0.27, 0.33, p);
      tempStart.copy(STOP_A_DRIVER_HANDS);
      tempEnd.copy(cargoBayWorldPosRef.current);
      tempPos.copy(tempStart).lerp(tempEnd, t);
      tempPos.y += Math.sin(t * Math.PI) * 0.18;
      scale = THREE.MathUtils.lerp(1, 0.82, t);
      rotY = THREE.MathUtils.lerp(0, truckHeadingRef.current, t);
    } else if (p < 0.77) {
      // Scene 3: Locked 1:1 inside the truck's passenger-side cargo bay along the highway
      tempPos.copy(cargoBayWorldPosRef.current);
      scale = 0.82;
      rotY = truckHeadingRef.current;
    } else if (p < 0.83) {
      // Scene 4a: Driver lifts package out of open bay at Truck Stop B
      const t = smoothstep(0.77, 0.83, p);
      tempStart.copy(cargoBayWorldPosRef.current);
      tempMid.copy(STOP_B_DRIVER_HANDS);
      tempPos.copy(tempStart).lerp(tempMid, t);
      tempPos.y += Math.sin(t * Math.PI) * 0.18;
      scale = THREE.MathUtils.lerp(0.82, 1, t);
      rotY = THREE.MathUtils.lerp(truckHeadingRef.current, 0, t);
    } else if (p < 0.89) {
      // Scene 4b: Driver hands package cleanly into receiver's extended hands
      const t = smoothstep(0.83, 0.89, p);
      tempPos.copy(STOP_B_DRIVER_HANDS).lerp(STOP_B_RECEIVER_HANDS, t);
      tempPos.y += Math.sin(t * Math.PI) * 0.14;
      rotY = THREE.MathUtils.lerp(0, -0.08, t);
    } else {
      // Scene 5: Held cleanly by receiver at Truck Stop B
      tempPos.copy(STOP_B_RECEIVER_HANDS);
      rotY = -0.08;
    }

    pkg.position.copy(tempPos);
    pkg.rotation.y = rotY;
    pkg.scale.setScalar(scale);
  });

  return (
    <group ref={packageRef} position={STOP_A_SHIPPER_HANDS.toArray()}>
      {/* Corrugated kraft cardboard body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.28, 0.34]} />
        <meshStandardMaterial color="#b98a58" roughness={0.86} metalness={0.02} />
      </mesh>

      {/* Packing tape seam */}
      <mesh position={[0, 0.141, 0]}>
        <boxGeometry args={[0.425, 0.005, 0.075]} />
        <meshStandardMaterial color="#d4b487" roughness={0.52} metalness={0.05} />
      </mesh>

      {/* Minimal restrained PrixPack green dispatch label */}
      <mesh position={[0.08, 0.143, 0.08]}>
        <boxGeometry args={[0.14, 0.004, 0.095]} />
        <meshStandardMaterial color="#f3f4ef" roughness={0.7} />
      </mesh>
      <mesh position={[0.045, 0.145, 0.08]}>
        <boxGeometry args={[0.038, 0.004, 0.078]} />
        <meshStandardMaterial
          color="#27d968"
          emissive="#27d968"
          emissiveIntensity={0.22}
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}
