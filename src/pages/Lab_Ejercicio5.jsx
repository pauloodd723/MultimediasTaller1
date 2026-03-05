
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, useEnvironment } from "@react-three/drei";
import * as THREE from "three";


const HDR_PATH = "public/assets/compuestos/map.hdr";   

// Esfera metálica para apreciar las reflexiones del HDRI
function MetallicSphere({ position, roughness, metalness, color }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.3;
  });
  return (
    <mesh ref={ref} position={position} castShadow>
      <sphereGeometry args={[0.7, 64, 64]} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        envMapIntensity={1.5}
      />
    </mesh>
  );
}

// Torus para más variedad
function SpinningTorus({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.getElapsedTime() * 0.5;
      ref.current.rotation.z = clock.getElapsedTime() * 0.3;
    }
  });
  return (
    <mesh ref={ref} position={position} castShadow>
      <torusGeometry args={[0.6, 0.22, 32, 64]} />
      <meshStandardMaterial
        color="#c0c0c0"
        roughness={0.05}
        metalness={1}
        envMapIntensity={2}
      />
    </mesh>
  );
}

// Escena completa con HDRI
function HDRScene() {
  return (
    <>
      {/* 
        
      */}
      <Environment
        files={HDR_PATH}
        background            // muestra el HDRI como fondo
        backgroundBlurriness={0.1}
      />

      {/* Luz adicional suave */}
      <ambientLight intensity={0.1} />

      {/* Objetos metálicos que reflejan el entorno */}
      <MetallicSphere position={[-2.5, 0, 0]} roughness={0.0} metalness={1} color="#aaaaaa" />
      <MetallicSphere position={[0, 0, 0]}    roughness={0.3} metalness={1} color="#ffddaa" />
      <MetallicSphere position={[2.5, 0, 0]}  roughness={0.7} metalness={0.8} color="#aaddff" />

      <SpinningTorus position={[0, -2, 0]} />

      {/* Plano de suelo semi-reflectante */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#222" roughness={0.2} metalness={0.5} />
      </mesh>

      <OrbitControls />
    </>
  );
}

export default function Lab_Ejercicio5() {
  return (
    <div style={{ width: "100%", height: "calc(100vh - 80px)" }}>
      <h4 style={{ color: "white", textAlign: "center", padding: "10px 0" }}>
        Lab Ejercicio 5 – HDRI Environment Map (iluminación de 360° realista)
      </h4>
      <Canvas
        shadows
        camera={{ position: [0, 1, 6], fov: 50 }}
        gl={{ toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1 }}
      >
        <HDRScene />
      </Canvas>
    </div>
  );
}
