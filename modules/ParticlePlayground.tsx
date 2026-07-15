"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useFunStore } from "@/store/useFunStore";

const COLORS = ["#a855f7", "#22d3ee", "#f472b6", "#facc15"];

function Stars({ colorIndex }: { colorIndex: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(2000 * 3);
    for (let i = 0; i < arr.length; i++) arr[i] = (Math.random() - 0.5) * 12;
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.05;
      ref.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={COLORS[colorIndex % COLORS.length]}
        size={0.06}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

export default function ParticlePlayground() {
  const [ci, setCi] = useState(0);
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-4 rounded-2xl max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-2xl font-bold gradient-text">Particle Playground</h2>
        <button
          className="btn-fun text-sm"
          onClick={() => {
            setCi((i) => i + 1);
            registerGame("particle-playground");
          }}
        >
          Renk Değiştir 🌈
        </button>
      </div>
      <div className="w-full h-80 rounded-2xl overflow-hidden bg-black/30">
        <Canvas camera={{ position: [0, 0, 6] }}>
          <Stars colorIndex={ci} />
        </Canvas>
      </div>
      <p className="text-white/50 text-xs mt-2 text-center">
        Dönen 3D parçacık evreni · Three.js
      </p>
    </div>
  );
}
