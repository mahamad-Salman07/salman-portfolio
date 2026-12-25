
"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function Planet() {
  const planet = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (planet.current) {
      planet.current.rotation.y += delta * 0.16;
    }

    if (orbit.current) {
      orbit.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group>
      <group ref={planet}>
        <mesh>
          <sphereGeometry args={[1.2, 64, 64]} />
          <meshStandardMaterial
            color="#123b82"
            metalness={0.75}
            roughness={0.28}
            emissive="#092c75"
            emissiveIntensity={0.55}
          />
        </mesh>

        <mesh scale={1.035}>
          <sphereGeometry args={[1.2, 48, 48]} />
          <meshBasicMaterial
            color="#2583ff"
            transparent
            opacity={0.12}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      <mesh rotation={[1.1, 0.25, 0.3]}>
        <torusGeometry args={[1.65, 0.015, 16, 120]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      <group ref={orbit} rotation={[1.2, 0.4, 0.4]}>
        <mesh>
          <torusGeometry args={[2.0, 0.012, 16, 120]} />
          <meshBasicMaterial
            color="#2563ff"
            transparent
            opacity={0.8}
          />
        </mesh>

        <mesh position={[2, 0, 0]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshBasicMaterial color="#7dd3fc" />
        </mesh>
      </group>
    </group>
  );
}
