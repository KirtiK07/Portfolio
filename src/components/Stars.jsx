import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function StarField({ count = 4000 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // uniform points inside a sphere
      const r = 1.3 * Math.cbrt(Math.random());
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(p) * Math.cos(t);
      arr[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      arr[i * 3 + 2] = r * Math.cos(p);
    }
    return arr;
  }, [count]);

  useFrame((_, d) => {
    ref.current.rotation.x -= d / 18;
    ref.current.rotation.y -= d / 24;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#c4b5fd" size={0.0022} sizeAttenuation transparent opacity={0.9} depthWrite={false} />
      </points>
    </group>
  );
}

export default function Stars() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]}>
        <StarField />
      </Canvas>
    </div>
  );
}
