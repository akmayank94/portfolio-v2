"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GeometricWaveMesh({ isLight }: { isLight: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const lineGeomRef = useRef<THREE.BufferGeometry>(null);
  const pointsGeomRef = useRef<THREE.BufferGeometry>(null);

  const cols = 13;
  const rows = 6;
  const spacingX = 0.62;
  const spacingZ = 0.52;

  const { basePositions, edgeIndices } = useMemo(() => {
    const pts: { x: number; z: number; phase: number; amp: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * spacingX;
        const z = (r - (rows - 1) / 2) * spacingZ;
        // Deterministic subtle organic offset so it looks like a custom triangulated network
        const jitterX = Math.sin(r * 3.1 + c * 1.7) * 0.14;
        const jitterZ = Math.cos(r * 2.3 + c * 2.9) * 0.12;
        pts.push({
          x: x + jitterX,
          z: z + jitterZ,
          phase: c * 0.55 + r * 0.8,
          amp: 0.28 + ((r + c) % 3) * 0.09,
        });
      }
    }

    const edges: number[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        if (c < cols - 1) edges.push(idx, idx + 1);
        if (r < rows - 1) edges.push(idx, idx + cols);
        if (c < cols - 1 && r < rows - 1) {
          if ((r + c) % 2 === 0) {
            edges.push(idx, idx + cols + 1);
          } else {
            edges.push(idx + 1, idx + cols);
          }
        }
      }
    }

    return { basePositions: pts, edgeIndices: edges };
  }, []);

  const pointPositions = useMemo(
    () => new Float32Array(basePositions.length * 3),
    [basePositions.length]
  );
  const linePositions = useMemo(
    () => new Float32Array(edgeIndices.length * 3),
    [edgeIndices.length]
  );

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime() * 0.55;

    for (let i = 0; i < basePositions.length; i++) {
      const p = basePositions[i];
      const y =
        Math.sin(t + p.phase) * p.amp +
        Math.cos(t * 0.7 + p.x * 0.8) * 0.16;

      pointPositions[i * 3] = p.x;
      pointPositions[i * 3 + 1] = y;
      pointPositions[i * 3 + 2] = p.z;
    }

    for (let i = 0; i < edgeIndices.length; i++) {
      const ptIdx = edgeIndices[i];
      linePositions[i * 3] = pointPositions[ptIdx * 3];
      linePositions[i * 3 + 1] = pointPositions[ptIdx * 3 + 1];
      linePositions[i * 3 + 2] = pointPositions[ptIdx * 3 + 2];
    }

    if (pointsGeomRef.current) {
      pointsGeomRef.current.attributes.position.needsUpdate = true;
    }
    if (lineGeomRef.current) {
      lineGeomRef.current.attributes.position.needsUpdate = true;
    }

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.48 + pointer.y * 0.12,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.18,
        0.04
      );
    }
  });

  const lineColor = isLight ? "#27272a" : "#9ca3af";
  const nodeColor = isLight ? "#111111" : "#f4f4f0";

  return (
    <group ref={groupRef} position={[0, -0.1, 0]} rotation={[0.48, 0, 0]}>
      <lineSegments>
        <bufferGeometry ref={lineGeomRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color={lineColor}
          transparent
          opacity={isLight ? 0.35 : 0.32}
        />
      </lineSegments>

      <points>
        <bufferGeometry ref={pointsGeomRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[pointPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={nodeColor}
          size={0.075}
          sizeAttenuation
          transparent
          opacity={0.9}
        />
      </points>
    </group>
  );
}

export default function HeroNodeMesh() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const checkTheme = () => {
      setIsLight(document.documentElement.classList.contains("light"));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full h-full min-h-[190px] sm:min-h-[220px]">
      <Canvas
        camera={{ position: [0, 0.4, 5.1], fov: 38 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <GeometricWaveMesh isLight={isLight} />
      </Canvas>
    </div>
  );
}