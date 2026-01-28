import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

// Geometric human-like figure made of abstract shapes
const AbstractHuman = ({ mousePosition }) => {
  const headRef = useRef();
  const bodyRef = useRef();
  const groupRef = useRef();
  
  // Breathing animation and mouse tracking
  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Breathing effect on body
    if (bodyRef.current) {
      bodyRef.current.scale.y = 1 + Math.sin(time * 2) * 0.05;
    }
    
    // Head follows mouse
    if (headRef.current && mousePosition) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        mousePosition.x * 0.3,
        0.05
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        mousePosition.y * 0.2,
        0.05
      );
    }
    
    // Subtle sway
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(time * 0.5) * 0.05;
    }
  });
  
  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Head - glowing sphere */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh ref={headRef} position={[0, 2.2, 0]}>
          <icosahedronGeometry args={[0.6, 2]} />
          <MeshDistortMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={0.4}
            distort={0.2}
            speed={2}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      </Float>
      
      {/* Face glow / eye area */}
      <mesh position={[0, 2.25, 0.4]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
      </mesh>
      
      {/* Neck - cylinder */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 0.4, 8]} />
        <meshStandardMaterial color="#6366f1" metalness={0.5} roughness={0.3} />
      </mesh>
      
      {/* Body - distorted box */}
      <mesh ref={bodyRef} position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 1.5, 0.5]} />
        <MeshDistortMaterial
          color="#4f46e5"
          emissive="#4f46e5"
          emissiveIntensity={0.2}
          distort={0.15}
          speed={1.5}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
      
      {/* Left arm */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <mesh position={[-0.8, 0.8, 0]} rotation={[0, 0, 0.3]}>
          <capsuleGeometry args={[0.1, 0.8, 8, 16]} />
          <meshStandardMaterial color="#6366f1" metalness={0.5} roughness={0.3} />
        </mesh>
      </Float>
      
      {/* Right arm */}
      <Float speed={1.8} rotationIntensity={0.1} floatIntensity={0.2}>
        <mesh position={[0.8, 0.8, 0]} rotation={[0, 0, -0.3]}>
          <capsuleGeometry args={[0.1, 0.8, 8, 16]} />
          <meshStandardMaterial color="#6366f1" metalness={0.5} roughness={0.3} />
        </mesh>
      </Float>
      
      {/* Legs */}
      <mesh position={[-0.25, -0.6, 0]}>
        <capsuleGeometry args={[0.12, 0.8, 8, 16]} />
        <meshStandardMaterial color="#4338ca" metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh position={[0.25, -0.6, 0]}>
        <capsuleGeometry args={[0.12, 0.8, 8, 16]} />
        <meshStandardMaterial color="#4338ca" metalness={0.5} roughness={0.3} />
      </mesh>
      
      {/* Aura / energy field */}
      <mesh position={[0, 0.8, 0]}>
        <torusGeometry args={[1.2, 0.02, 16, 100]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.0, 0.02, 16, 100]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, 0.8, 0]} rotation={[-Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.1, 0.02, 16, 100]} />
        <meshBasicMaterial color="#ec4899" transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

// Orbiting particles around the avatar
const OrbitingParticles = () => {
  const particlesRef = useRef();
  const count = 50;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2 + Math.random() * 0.5;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 3;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#8b5cf6"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const Avatar3D = () => {
  const containerRef = useRef();
  const mousePosition = useRef({ x: 0, y: 0 });
  
  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      mousePosition.current = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -((e.clientY - rect.top) / rect.height) * 2 + 1,
      };
    }
  };
  
  return (
    <div
      ref={containerRef}
      className="w-full h-[400px] md:h-[500px]"
      onMouseMove={handleMouseMove}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <pointLight position={[-5, 5, 5]} intensity={0.4} color="#8b5cf6" />
        <pointLight position={[5, -5, 5]} intensity={0.3} color="#06b6d4" />
        
        <AbstractHuman mousePosition={mousePosition.current} />
        <OrbitingParticles />
      </Canvas>
    </div>
  );
};

export default Avatar3D;
