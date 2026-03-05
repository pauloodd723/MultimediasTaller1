import { useState, useEffect, useRef } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { TextureLoader } from "three";
import * as THREE from "three";

const MESH_NAME = "Cube035_Cube034-Mesh_1";

const TEXTURE_2_URL = "https://threejs.org/examples/textures/uv_grid_opengl.jpg";

function ChickenModel({ textureIndex }) {
  const { scene } = useGLTF("/assets/Chicken.glb");
  const altTexture = useLoader(TextureLoader, TEXTURE_2_URL);
  const originalMatRef = useRef(null);

  // Guarda el material original la primera vez que monta
  useEffect(() => {
    scene.traverse((obj) => {
      if (obj.isMesh && obj.name === MESH_NAME) {
        if (!originalMatRef.current) {
          originalMatRef.current = obj.material.clone();
        }
      }
    });
  }, [scene]);

  // Aplica la textura correcta según el estado
  useEffect(() => {
    if (!originalMatRef.current) return;
    scene.traverse((obj) => {
      if (obj.isMesh && obj.name === MESH_NAME) {
        if (textureIndex === 0) {
          obj.material = originalMatRef.current.clone();
        } else {
          obj.material = new THREE.MeshStandardMaterial({ map: altTexture });
        }
        obj.material.needsUpdate = true;
      }
    });
  }, [scene, textureIndex, altTexture]);

  return <primitive object={scene} scale={2} position={[0, -1, 0]} />;
}

function ClickableChicken() {
  const [textureIndex, setTextureIndex] = useState(0);

  const handleClick = (e) => {
    if (e.object.name === MESH_NAME) {
      e.stopPropagation();
      setTextureIndex((prev) => (prev === 0 ? 1 : 0));
    }
  };

  return (
    <group onClick={handleClick}>
      <ChickenModel textureIndex={textureIndex} />
    </group>
  );
}

export default function Lab_Ejercicio1() {
  return (
    <div style={{ width: "100%", height: "calc(100vh - 80px)" }}>
      <h4 style={{ color: "white", textAlign: "center", padding: "10px 0" }}>
        Lab Ejercicio 1 – Chicken.glb · Clic sobre el cuerpo para cambiar textura 🐔
      </h4>
      <Canvas
        shadows
        camera={{ position: [0, 2, 6], fov: 50 }}
        style={{ background: "#1a1a2e" }}
      >
        {/* Iluminación ambiental */}
        <ambientLight intensity={0.5} />

        {/* Iluminación direccional principal */}
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        {/* Luz de relleno trasera */}
        <directionalLight position={[-4, 3, -4]} intensity={0.4} color="#aaddff" />

        {/* Plano de suelo */}
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#2d2d44" />
        </mesh>

        {/* Modelo del pollo */}
        <ClickableChicken />

        {/* Control de cámara */}
        <OrbitControls />
      </Canvas>
    </div>
  );
}