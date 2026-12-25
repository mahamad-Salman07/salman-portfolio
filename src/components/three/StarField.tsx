
"use client";

import { Stars } from "@react-three/drei";

export default function StarField() {
  return (
    <Stars
      radius={65}
      depth={45}
      count={1600}
      factor={3}
      saturation={0.5}
      fade
      speed={0.35}
    />
  );
}
