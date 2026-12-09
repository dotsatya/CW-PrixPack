"use client";

import { Component, Suspense, useEffect, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { DeliveryPackage } from "./DeliveryPackage";
import { HighwayEnvironment } from "./HighwayEnvironment";
import { SemiTruckModel } from "./SemiTruckModel";
import {
  CORRIDOR_CURVE,
  getTruckSplineProgress,
  sampleTruckTrackingCamera,
} from "./journeyPath";

interface JourneySceneCanvasProps {
  progressRef: React.MutableRefObject<number>;
  isActive: boolean;
  isMobile: boolean;
  onWebGLError?: () => void;
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; onError?: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Orchestrates one shared damped scroll progress value and synchronized
 * truck-tracking camera rig so truck, package, bay door, route filament,
 * and camera stay 100% locked together without lag or clipping.
 */
function SynchronizedJourneyRig({
  progressRef,
  isMobile,
}: {
  progressRef: React.MutableRefObject<number>;
  isMobile: boolean;
}) {
  const dampedProgressRef = useRef(0);
  const tractorWorldPosRef = useRef(
    CORRIDOR_CURVE.getPointAt(getTruckSplineProgress(0))
  );
  const cargoBayWorldPosRef = useRef(new THREE.Vector3(-16.1, 0.72, -1.8));
  const truckHeadingRef = useRef(Math.PI / 2);

  const desiredPos = useRef(new THREE.Vector3());
  const desiredLook = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3());
  const initialized = useRef(false);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Single damped scroll progress shared identically by truck, package, door, route & camera
    dampedProgressRef.current = THREE.MathUtils.damp(
      dampedProgressRef.current,
      progressRef.current,
      7.5,
      dt
    );

    sampleTruckTrackingCamera(
      dampedProgressRef.current,
      tractorWorldPosRef.current,
      isMobile,
      desiredPos.current,
      desiredLook.current
    );

    if (!initialized.current) {
      state.camera.position.copy(desiredPos.current);
      currentLook.current.copy(desiredLook.current);
      state.camera.lookAt(currentLook.current);
      initialized.current = true;
      return;
    }

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      desiredPos.current.x,
      8.5,
      dt
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      desiredPos.current.y,
      8.5,
      dt
    );
    state.camera.position.z = THREE.MathUtils.damp(
      state.camera.position.z,
      desiredPos.current.z,
      8.5,
      dt
    );

    currentLook.current.x = THREE.MathUtils.damp(
      currentLook.current.x,
      desiredLook.current.x,
      8.5,
      dt
    );
    currentLook.current.y = THREE.MathUtils.damp(
      currentLook.current.y,
      desiredLook.current.y,
      8.5,
      dt
    );
    currentLook.current.z = THREE.MathUtils.damp(
      currentLook.current.z,
      desiredLook.current.z,
      8.5,
      dt
    );

    state.camera.lookAt(currentLook.current);
  });

  return (
    <>
      <HighwayEnvironment
        dampedProgressRef={dampedProgressRef}
        isMobile={isMobile}
      />
      <SemiTruckModel
        dampedProgressRef={dampedProgressRef}
        cargoBayWorldPosRef={cargoBayWorldPosRef}
        tractorWorldPosRef={tractorWorldPosRef}
        truckHeadingRef={truckHeadingRef}
        isMobile={isMobile}
      />
      <DeliveryPackage
        dampedProgressRef={dampedProgressRef}
        cargoBayWorldPosRef={cargoBayWorldPosRef}
        truckHeadingRef={truckHeadingRef}
      />
    </>
  );
}

export function JourneySceneCanvas({
  progressRef,
  isActive,
  isMobile,
  onWebGLError,
}: JourneySceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onWebGLError?.();
    };
    el.addEventListener("webglcontextlost", handleContextLost, true);
    return () => {
      el.removeEventListener("webglcontextlost", handleContextLost, true);
    };
  }, [onWebGLError]);

  return (
    <div ref={containerRef} className="h-full w-full">
      <SceneErrorBoundary onError={onWebGLError}>
        <Canvas
          shadows={isMobile ? false : "percentage"}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          frameloop={isActive ? "always" : "never"}
          camera={{
            position: [-26, 4.2, -1],
            fov: isMobile ? 48 : 38,
            near: 0.2,
            far: 160,
          }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
          }}
        >
          <color attach="background" args={["#080A09"]} />
          <fog attach="fog" args={["#080A09", 26, 82]} />

          <hemisphereLight args={["#9bb4a5", "#0c110e", 0.72]} />
          <directionalLight
            position={[-8, 22, 16]}
            intensity={1.85}
            color="#eef3ef"
            castShadow={!isMobile}
            shadow-mapSize={[1024, 1024]}
            shadow-camera-left={-36}
            shadow-camera-right={44}
            shadow-camera-top={24}
            shadow-camera-bottom={-24}
            shadow-bias={-0.0004}
          />
          <directionalLight
            position={[20, 9, -20]}
            intensity={0.7}
            color="#a0ddaf"
          />

          <Suspense fallback={null}>
            <Environment resolution={128}>
              <Lightformer
                form="rect"
                intensity={1.6}
                color="#dce5df"
                position={[0, 12, 6]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[28, 8, 1]}
              />
              <Lightformer
                form="rect"
                intensity={0.9}
                color="#a0ddaf"
                position={[-16, 4, -12]}
                rotation={[0, Math.PI / 4, 0]}
                scale={[12, 3, 1]}
              />
              <Lightformer
                form="rect"
                intensity={0.8}
                color="#ffe3b8"
                position={[18, 4, -10]}
                rotation={[0, -Math.PI / 4, 0]}
                scale={[10, 3, 1]}
              />
            </Environment>

            <SynchronizedJourneyRig
              progressRef={progressRef}
              isMobile={isMobile}
            />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
