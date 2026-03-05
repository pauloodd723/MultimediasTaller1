
import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

// Paletas de colores para cada grupo
const COLORES_A = ["#ff4444", "#ff9900", "#ffdd00", "#44ff88", "#4488ff", "#cc44ff"];
const COLORES_B = ["#00eeff", "#00ffaa", "#88ff00", "#ff0088", "#ff6600", "#ffffff"];

function randomColor(palette) {
  return palette[Math.floor(Math.random() * palette.length)];
}

// ── GRUPO A – Rotación orbital alrededor del centro 
function GrupoA({ posX }) {
  const groupRef = useRef();
  const [colors, setColors] = useState(["#ff4444", "#ff9900", "#ffdd00"]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.8;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    setColors([
      randomColor(COLORES_A),
      randomColor(COLORES_A),
      randomColor(COLORES_A),
    ]);
  };

  const positions = [
    [0, 0, 0],
    [1.4, 0, 0],
    [-1.4, 0, 0],
  ];

  return (
    <group ref={groupRef} position={[posX, 0, 0]} onClick={handleClick}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial color={colors[i]} />
        </mesh>
      ))}
    </group>
  );
}

// ── GRUPO B – Movimiento de rebote vertical (bounce) ─────────────────────────
function GrupoB({ posX }) {
  const refs = [useRef(), useRef(), useRef()];
  const [colors, setColors] = useState(["#00eeff", "#00ffaa", "#88ff00"]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    refs.forEach((r, i) => {
      if (r.current) {
        r.current.position.y = Math.abs(Math.sin(t * 2 + i * 1.2)) * 1.5;
      }
    });
  });

  const handleClick = (e) => {
    e.stopPropagation();
    setColors([
      randomColor(COLORES_B),
      randomColor(COLORES_B),
      randomColor(COLORES_B),
    ]);
  };

  const xOffsets = [-1.4, 0, 1.4];

  return (
    <group position={[posX, 0, 0]} onClick={handleClick}>
      {xOffsets.map((xOff, i) => (
        <mesh key={i} ref={refs[i]} position={[xOff, 0, 0]} castShadow>
          <sphereGeometry args={[0.45, 32, 32]} />
          <meshStandardMaterial color={colors[i]} />
        </mesh>
      ))}
    </group>
  );
}

export default function Lab_Ejercicio4() {
  return (
    <div style={{ width: "100%", height: "calc(100vh - 80px)" }}>
      <h4 style={{ color: "white", textAlign: "center", padding: "10px 0" }}>
        Lab Ejercicio 4 – Clic en cada grupo para cambiar colores
        &nbsp;|&nbsp; Grupo A: rotación · Grupo B: rebote
      </h4>
      <Canvas
        shadows
        camera={{ position: [0, 3, 9], fov: 50 }}
        style={{ background: "#111122" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />

        {/* Plano de suelo */}
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial color="#1a1a33" />
        </mesh>

        {/* Grupo A – izquierda */}
        <GrupoA posX={-3.5} />

        {/* Grupo B – derecha */}
        <GrupoB posX={3.5} />

        <OrbitControls />
      </Canvas>
    </div>
  );
}
