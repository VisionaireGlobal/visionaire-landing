"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";

export default function Globe() {
  return (
    <div className="h-[400px] w-full max-w-3xl mx-auto">
      <Canvas
        camera={{ position: [0, 0, 5] }}
        dpr={[1, 1.5]} // 🔥 performance control
      >
        {/* LIGHTING */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 3, 3]} intensity={1} />

        {/* GLOBE */}
        <Sphere args={[2, 64, 64]}>
          <meshStandardMaterial
            wireframe
            color="#ffffff"
            transparent
            opacity={0.3}
          />
        </Sphere>

        {/* CONTROLS */}
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
