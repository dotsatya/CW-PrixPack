import * as THREE from "three";

/**
 * Highway + Truck-Stop Corridor Spline
 *
 * Designed with razor-straight parallel segments through both Truck Stop A and
 * Truck Stop B bays (z = -2.5) so the tractor and 53ft trailer park cleanly
 * inside the painted stalls, connected by a sweeping highway S-curve.
 */
export const CORRIDOR_CONTROL_POINTS = [
  new THREE.Vector3(-44, 0, -13), // Upper-left entry approach
  new THREE.Vector3(-33, 0, -6.5),
  new THREE.Vector3(-24, 0, -2.5), // Straight approach into Truck Stop A
  new THREE.Vector3(-19, 0, -2.5),
  new THREE.Vector3(-12, 0, -2.5), // Truck Stop A straight bay exit
  new THREE.Vector3(-3, 0, 1.0), // Highway S-curve starts
  new THREE.Vector3(7, 0, 3.2),
  new THREE.Vector3(18, 0, 0.8),
  new THREE.Vector3(26, 0, -2.5), // Straight approach into Truck Stop B
  new THREE.Vector3(32, 0, -2.5),
  new THREE.Vector3(40, 0, -2.5), // Truck Stop B straight bay exit
  new THREE.Vector3(48, 0, -2.5),
];

export const CORRIDOR_CURVE = new THREE.CatmullRomCurve3(
  CORRIDOR_CONTROL_POINTS,
  false,
  "catmullrom",
  0.35
);

export const CORRIDOR_LENGTH = CORRIDOR_CURVE.getLength();

/**
 * Find exact normalized `s` values corresponding to x = -14.5 (Truck Stop A)
 * and x = +34.5 (Truck Stop B) on the straight bay segments.
 */
function findSplineSAtX(targetX: number): number {
  let bestS = 0;
  let bestDist = Infinity;
  const pt = new THREE.Vector3();
  const samples = 400;
  for (let i = 0; i <= samples; i++) {
    const s = i / samples;
    CORRIDOR_CURVE.getPointAt(s, pt);
    const d = Math.abs(pt.x - targetX);
    if (d < bestDist) {
      bestDist = d;
      bestS = s;
    }
  }
  return bestS;
}

export const TRUCK_STOP_A_S = findSplineSAtX(-14.2);
export const TRUCK_STOP_B_S = findSplineSAtX(34.8);

export const TRUCK_STOP_A = {
  bayOrigin: CORRIDOR_CURVE.getPointAt(TRUCK_STOP_A_S),
  canopyPos: new THREE.Vector3(-16.2, 0, -7.8),
  buildingPos: new THREE.Vector3(-16.2, 0, -13.2),
  // Tractor parks at x = -14.2, so trailer side cargo bay sits at x ≈ -17.7, z ≈ -1.62
  // Shipper & Driver stand on the concrete island (z = -0.95..+0.45) clear of the bay & each other
  shipperPos: new THREE.Vector3(-16.6, 0.08, 0.25),
  driverPos: new THREE.Vector3(-17.05, 0.08, -0.92),
} as const;

export const TRUCK_STOP_B = {
  bayOrigin: CORRIDOR_CURVE.getPointAt(TRUCK_STOP_B_S),
  canopyPos: new THREE.Vector3(32.8, 0, -7.8),
  buildingPos: new THREE.Vector3(32.8, 0, -13.2),
  // Tractor parks at x = +34.8, so trailer side cargo bay sits at x ≈ +31.3, z ≈ -1.62
  receiverPos: new THREE.Vector3(32.4, 0.08, 0.25),
  driverPos: new THREE.Vector3(31.95, 0.08, -0.92),
} as const;

export type JourneyStageId = 0 | 1 | 2 | 3 | 4;

export interface JourneyStageInfo {
  id: JourneyStageId;
  title: string;
  description: string;
  scrollTarget: number;
  isFinal?: boolean;
}

export const JOURNEY_STAGES: readonly JourneyStageInfo[] = [
  {
    id: 0,
    title: "Entering the corridor",
    description:
      "A driver already running this highway lane approaches the first truck stop.",
    scrollTarget: 0.06,
  },
  {
    id: 1,
    title: "01 — Package handoff",
    description: "Your shipment meets a driver at a truck stop.",
    scrollTarget: 0.27,
  },
  {
    id: 2,
    title: "02 — Already on the way",
    description:
      "Your package travels with a driver already headed that direction.",
    scrollTarget: 0.56,
  },
  {
    id: 3,
    title: "03 — Destination handoff",
    description: "Meet the receiving driver at the other end.",
    scrollTarget: 0.81,
  },
  {
    id: 4,
    title: "Delivered. Without waiting for the next day.",
    description:
      "Explanatory route flow: evening and rush packages move along existing freight corridors between truck stops.",
    scrollTarget: 0.96,
    isFinal: true,
  },
] as const;

export const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

export function getJourneyStageIndex(progress: number): JourneyStageId {
  if (progress < 0.16) return 0;
  if (progress < 0.38) return 1;
  if (progress < 0.72) return 2;
  if (progress < 0.9) return 3;
  return 4;
}

/** Maps unified damped progress [0..1] to the truck's exact spline position `s`. */
export function getTruckSplineProgress(progress: number): number {
  const p = THREE.MathUtils.clamp(progress, 0, 1);

  if (p <= 0.19) {
    const t = smoothstep(0, 0.19, p);
    return THREE.MathUtils.lerp(0.06, TRUCK_STOP_A_S, t);
  }
  if (p <= 0.37) {
    return TRUCK_STOP_A_S;
  }
  if (p <= 0.74) {
    const t = smoothstep(0.37, 0.74, p);
    return THREE.MathUtils.lerp(TRUCK_STOP_A_S, TRUCK_STOP_B_S, t);
  }
  return TRUCK_STOP_B_S;
}

/** Returns cargo bay door open ratio [0..1] during Stop A and Stop B handoffs. */
export function getCargoDoorOpenFactor(progress: number): number {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  // Stop A door opens 0.18..0.22, closes 0.32..0.36
  if (p >= 0.18 && p <= 0.36) {
    if (p < 0.22) return smoothstep(0.18, 0.22, p);
    if (p > 0.32) return 1 - smoothstep(0.32, 0.36, p);
    return 1;
  }
  // Stop B door opens 0.74..0.78, closes 0.87..0.91
  if (p >= 0.74 && p <= 0.91) {
    if (p < 0.78) return smoothstep(0.74, 0.78, p);
    if (p > 0.87) return 1 - smoothstep(0.87, 0.91, p);
    return 1;
  }
  return 0;
}

export function getBrakeIntensity(progress: number): number {
  const p = THREE.MathUtils.clamp(progress, 0, 1);
  if (p >= 0.15 && p <= 0.36) return 0.95;
  if (p >= 0.7 && p <= 1.0) return 0.95;
  return 0.18;
}

export function getRouteFillProgress(progress: number): number {
  return smoothstep(0.37, 0.74, progress);
}

interface CameraOffsetKeyframe {
  at: number;
  /** Offset relative to the live truck tractor position (guarantees truck stays framed!). */
  posOffset: THREE.Vector3;
  lookOffset: THREE.Vector3;
}

const TRUCK_RELATIVE_CAMERA_KEYS: readonly CameraOffsetKeyframe[] = [
  {
    // Scene 1: Low-to-mid 3/4 view ahead-right of incoming truck
    at: 0.0,
    posOffset: new THREE.Vector3(9.5, 3.8, 9.2),
    lookOffset: new THREE.Vector3(-1.8, 1.35, 0.0),
  },
  {
    // Approaching Truck Stop A
    at: 0.17,
    posOffset: new THREE.Vector3(6.2, 3.0, 7.6),
    lookOffset: new THREE.Vector3(-1.6, 1.2, 0.4),
  },
  {
    // Scene 2: Focused 3/4 close-up on Truck Stop A bay + shipper + driver + side locker
    at: 0.27,
    posOffset: new THREE.Vector3(2.4, 2.3, 6.2),
    lookOffset: new THREE.Vector3(-2.6, 1.0, 1.1),
  },
  {
    // Pulling out onto highway
    at: 0.4,
    posOffset: new THREE.Vector3(-8.5, 4.1, 8.8),
    lookOffset: new THREE.Vector3(1.2, 1.3, 0.0),
  },
  {
    // Scene 3: Sweeping highway chase showing truck + road + route progress
    at: 0.57,
    posOffset: new THREE.Vector3(-9.2, 4.5, 9.5),
    lookOffset: new THREE.Vector3(2.2, 1.2, 0.0),
  },
  {
    // Approaching Truck Stop B
    at: 0.73,
    posOffset: new THREE.Vector3(-7.4, 3.6, 8.4),
    lookOffset: new THREE.Vector3(0.4, 1.25, 0.2),
  },
  {
    // Scene 4: Focused 3/4 view on Truck Stop B destination handoff
    at: 0.82,
    posOffset: new THREE.Vector3(2.4, 2.35, 6.2),
    lookOffset: new THREE.Vector3(-2.6, 1.0, 1.1),
  },
  {
    // Scene 5: Calm resting wide composition at Truck Stop B
    at: 1.0,
    posOffset: new THREE.Vector3(6.8, 3.6, 8.6),
    lookOffset: new THREE.Vector3(-2.4, 1.35, -0.4),
  },
];

const tempPosOffset = new THREE.Vector3();
const tempLookOffset = new THREE.Vector3();

/**
 * Computes camera position & lookAt relative to the LIVE truck position so the
 * truck, handoff, and truck stop stay centered and unobstructed at any scroll speed.
 */
export function sampleTruckTrackingCamera(
  dampedProgress: number,
  tractorPos: THREE.Vector3,
  isMobile: boolean,
  outPos: THREE.Vector3,
  outLook: THREE.Vector3
) {
  const p = THREE.MathUtils.clamp(dampedProgress, 0, 1);

  let idx = 0;
  while (
    idx < TRUCK_RELATIVE_CAMERA_KEYS.length - 2 &&
    p > TRUCK_RELATIVE_CAMERA_KEYS[idx + 1].at
  ) {
    idx++;
  }

  const a = TRUCK_RELATIVE_CAMERA_KEYS[idx];
  const b = TRUCK_RELATIVE_CAMERA_KEYS[idx + 1];
  const localT = smoothstep(a.at, b.at, p);

  tempPosOffset.copy(a.posOffset).lerp(b.posOffset, localT);
  tempLookOffset.copy(a.lookOffset).lerp(b.lookOffset, localT);

  if (isMobile) {
    tempPosOffset.y += 1.4;
    tempPosOffset.z += 3.2;
  }

  outPos.copy(tractorPos).add(tempPosOffset);
  outLook.copy(tractorPos).add(tempLookOffset);
}
