
"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Planet from "./Planet";
import StarField from "./StarField";

export default function HeroScene() {
  return (
    <div className="h-[400px] w-full md:h-[580px]">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.2} />

          <pointLight
            position={[4, 3, 4]}
            intensity={35}
            color="#38bdf8"
          />

          <pointLight
            position={[-4, -2, -3]}
            intensity={18}
            color="#2563ff"
          />

          <StarField />
          <Planet />
        </Suspense>
      </Canvas>
    </div>
  );
}
