import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Orb() {
  const group = useRef();
  const inner = useRef();

  const { nodes, lines } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.5, 2);
    const pos = geo.attributes.position;
    const seen = new Map();
    const pts = [];
    for (let i = 0; i < pos.count; i++) {
      const key = `${pos.getX(i).toFixed(3)},${pos.getY(i).toFixed(3)},${pos.getZ(i).toFixed(3)}`;
      if (!seen.has(key)) {
        seen.set(key, true);
        pts.push(new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i)));
      }
    }
    const nodeArr = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => p.toArray(nodeArr, i * 3));
    const seg = [];
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        if (pts[i].distanceTo(pts[j]) < 0.62) seg.push(...pts[i].toArray(), ...pts[j].toArray());
    return { nodes: nodeArr, lines: new Float32Array(seg) };
  }, []);

  useFrame((state, d) => {
    group.current.rotation.y += d * 0.18;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.25;
    inner.current.rotation.y -= d * 0.4;
    inner.current.rotation.z += d * 0.2;
    const { x, y } = state.pointer;
    group.current.position.x += (x * 0.25 - group.current.position.x) * 0.05;
    group.current.position.y += (y * 0.25 - group.current.position.y) * 0.05;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={lines.length / 3} array={lines} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color="#8b5cf6" transparent opacity={0.45} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={nodes.length / 3} array={nodes} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial color="#67e8f9" size={0.07} sizeAttenuation />
      </points>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial color="#a78bfa" emissive="#6d28d9" emissiveIntensity={0.8} wireframe />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={1.2} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function NeuralOrb() {
  return (
    <Canvas camera={{ position: [0, 0, 4.6], fov: 50 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={30} color="#c4b5fd" />
      <Orb />
    </Canvas>
  );
}
