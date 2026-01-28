import { Canvas } from "@react-three/fiber";
import { Stars, Float, Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Animated nebula particles
const NebulaParticles = () => {
  const particlesRef = useRef();
  const count = 500;
  
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
    
    // Purple/blue/pink gradient colors
    const colorChoice = Math.random();
    if (colorChoice < 0.33) {
      colors[i * 3] = 0.6;     // R - purple
      colors[i * 3 + 1] = 0.2; // G
      colors[i * 3 + 2] = 0.8; // B
    } else if (colorChoice < 0.66) {
      colors[i * 3] = 0.2;     // R - cyan
      colors[i * 3 + 1] = 0.6; // G
      colors[i * 3 + 2] = 1.0; // B
    } else {
      colors[i * 3] = 1.0;     // R - pink
      colors[i * 3 + 1] = 0.3; // G
      colors[i * 3 + 2] = 0.7; // B
    }
  }
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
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
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
};

// Floating geometric shapes
const FloatingShapes = () => {
  const shapes = [
    { position: [-8, 4, -10], scale: 0.5, color: "#8b5cf6" },
    { position: [10, -3, -15], scale: 0.7, color: "#06b6d4" },
    { position: [-5, -6, -12], scale: 0.4, color: "#ec4899" },
    { position: [7, 5, -8], scale: 0.3, color: "#10b981" },
  ];
  
  return (
    <>
      {shapes.map((shape, i) => (
        <Float
          key={i}
          speed={1.5}
          rotationIntensity={2}
          floatIntensity={2}
          position={shape.position}
        >
          <mesh scale={shape.scale}>
            {i % 3 === 0 ? (
              <octahedronGeometry args={[1, 0]} />
            ) : i % 3 === 1 ? (
              <icosahedronGeometry args={[1, 0]} />
            ) : (
              <dodecahedronGeometry args={[1, 0]} />
            )}
            <meshStandardMaterial
              color={shape.color}
              emissive={shape.color}
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
              wireframe
            />
          </mesh>
        </Float>
      ))}
    </>
  );
};

// Mouse-following light
const MouseLight = () => {
  const lightRef = useRef();
  
  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.position.x = state.pointer.x * 10;
      lightRef.current.position.y = state.pointer.y * 10;
    }
  });
  
  return (
    <pointLight
      ref={lightRef}
      position={[0, 0, 5]}
      intensity={0.5}
      color="#8b5cf6"
      distance={20}
    />
  );
};

const Scene3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          {/* Ambient lighting */}
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 5]} intensity={0.3} />
          
          {/* Mouse-following light */}
          <MouseLight />
          
          {/* 3D starfield with depth */}
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
          />
          
          {/* Nebula particles */}
          <NebulaParticles />
          
          {/* Floating geometric shapes */}
          <FloatingShapes />
          
          {/* Sparkles for magic effect */}
          <Sparkles
            count={100}
            scale={20}
            size={2}
            speed={0.5}
            color="#8b5cf6"
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene3D;
