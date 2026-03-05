import { useState, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";

const MODEL_PATH = "public/assets/compuestos/Castle.glb";        
const INTERACTIVE_MESH_NAME = "Castle";          

function Model({ onMeshClick }) {
  const { scene } = useGLTF(MODEL_PATH);

  const handleClick = (e) => {
    e.stopPropagation();
    if (e.object.name === INTERACTIVE_MESH_NAME) {
      onMeshClick();
    }
  };

  return (
    <primitive
      object={scene}
      scale={1.5}
      position={[0, -1, 0]}
      onClick={handleClick}
    />
  );
}

export default function Lab_Ejercicio2() {
  const [extraLight, setExtraLight] = useState(false);

  const toggleLight = () => setExtraLight((prev) => !prev);

  return (
    <div style={{ width: "100%", height: "calc(100vh - 80px)" }}>
      <h4 style={{ color: "white", textAlign: "center", padding: "10px 0" }}>
        Lab Ejercicio 2 – Clic en la malla "{INTERACTIVE_MESH_NAME}" para cambiar iluminación
        &nbsp;
        <span style={{ color: extraLight ? "#ffe066" : "#888" }}>
          {extraLight ? "💡 Luz extra ACTIVA" : "💡 Luz extra apagada"}
        </span>
      </h4>
      <Canvas
        shadows
        camera={{ position: [0, 2, 5], fov: 50 }}
        style={{ background: "#0d0d1a" }}
      >
        {/* Luz tenue inicial – siempre presente */}
        <ambientLight intensity={1} />
        <directionalLight position={[3, 5, 3]} intensity={0.5} castShadow />

        {/* Segunda luz que se activa al clicar */}
        {extraLight && (
          <>
            <pointLight position={[0, 4, 0]} intensity={3} color="#fff5cc" />
            <spotLight
              position={[-4, 6, 2]}
              angle={0.4}
              penumbra={0.3}
              intensity={200}
              castShadow
              color="#fffbe0"
            />
          </>
        )}

        {/* Plano de suelo */}
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>

        {/* Modelo 3D */}
        <Model onMeshClick={toggleLight} />

        <OrbitControls />
      </Canvas>
    </div>
  );
}
