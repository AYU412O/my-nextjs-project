"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type BottleVariant = "amber" | "frosted" | "white" | "ceramic" | "dropper";

export function ProductBottle({
  variant = "amber", autoRotate = false, float = false,
  labelColor = "#f4efe6", capColor = "#c8a44d",
}: { variant?: BottleVariant; autoRotate?: boolean; float?: boolean; labelColor?: string; capColor?: string }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (autoRotate) group.current.rotation.y += delta * 0.5;
    if (float) group.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.06;
  });

  const { bodyMat, capMat, labelMat } = useMemo(() => {
    switch (variant) {
      case "frosted": return {
        bodyMat: new THREE.MeshPhysicalMaterial({ color: "#eef0ea", transmission: 0.4, roughness: 0.5, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.4, ior: 1.4 }),
        capMat: new THREE.MeshStandardMaterial({ color: capColor, metalness: 0.9, roughness: 0.25 }),
        labelMat: new THREE.MeshStandardMaterial({ color: labelColor, roughness: 0.7, metalness: 0.1 }),
      };
      case "white": return {
        bodyMat: new THREE.MeshPhysicalMaterial({ color: "#fafaf6", transmission: 0.15, roughness: 0.35, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.2, ior: 1.45 }),
        capMat: new THREE.MeshStandardMaterial({ color: capColor, metalness: 0.85, roughness: 0.3 }),
        labelMat: new THREE.MeshStandardMaterial({ color: "#dce8d5", roughness: 0.7 }),
      };
      case "ceramic": return {
        bodyMat: new THREE.MeshStandardMaterial({ color: "#c9772e", roughness: 0.55, metalness: 0.1 }),
        capMat: new THREE.MeshStandardMaterial({ color: "#8c6b45", roughness: 0.6 }),
        labelMat: new THREE.MeshStandardMaterial({ color: "#fff8f0", roughness: 0.65 }),
      };
      case "dropper": return {
        bodyMat: new THREE.MeshPhysicalMaterial({ color: "#f4f1e8", transmission: 0.3, roughness: 0.3, metalness: 0, clearcoat: 0.9, clearcoatRoughness: 0.15, ior: 1.5 }),
        capMat: new THREE.MeshStandardMaterial({ color: capColor, metalness: 0.9, roughness: 0.2 }),
        labelMat: new THREE.MeshStandardMaterial({ color: "#dce8d5", roughness: 0.7 }),
      };
      default: return {
        bodyMat: new THREE.MeshPhysicalMaterial({ color: "#8a4a14", transmission: 0.55, roughness: 0.18, metalness: 0, clearcoat: 0.9, clearcoatRoughness: 0.12, ior: 1.55, attenuationColor: "#b5651d", attenuationDistance: 1.2 }),
        capMat: new THREE.MeshStandardMaterial({ color: capColor, metalness: 0.95, roughness: 0.18 }),
        labelMat: new THREE.MeshStandardMaterial({ color: labelColor, roughness: 0.75, metalness: 0.05 }),
      };
    }
  }, [variant, capColor, labelColor]);

  return (
    <group ref={group} dispose={null}>
      <mesh material={bodyMat} castShadow receiveShadow><cylinderGeometry args={[0.62, 0.66, 1.5, 64, 8, false]} /></mesh>
      <mesh material={bodyMat} castShadow position={[0, 0.82, 0]}><cylinderGeometry args={[0.45, 0.62, 0.18, 64, 1, false]} /></mesh>
      <mesh material={bodyMat} castShadow position={[0, 0.97, 0]}><cylinderGeometry args={[0.42, 0.45, 0.16, 48]} /></mesh>
      <mesh material={capMat} castShadow position={[0, 1.16, 0]}><cylinderGeometry args={[0.46, 0.44, 0.36, 48]} /></mesh>
      <mesh material={capMat} castShadow position={[0, 1.35, 0]}><cylinderGeometry args={[0.4, 0.46, 0.04, 48]} /></mesh>
      <mesh material={labelMat} position={[0, -0.05, 0]}><cylinderGeometry args={[0.625, 0.625, 0.85, 64, 1, true]} /></mesh>
      <mesh position={[0, 0.4, 0]}><cylinderGeometry args={[0.628, 0.628, 0.03, 64, 1, true]} /><meshStandardMaterial color="#c8a44d" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.05, 0.63]}><circleGeometry args={[0.13, 32]} /><meshStandardMaterial color="#4c8c4a" roughness={0.5} metalness={0.2} /></mesh>
      <mesh position={[0, -0.76, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.5, 0.72, 48]} /><meshBasicMaterial color="#000000" transparent opacity={0.15} side={THREE.DoubleSide} /></mesh>
    </group>
  );
}
