
import { useState, useRef, useEffect } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import { TextureLoader } from "three";
import * as THREE from "three";


const BASE_MAP_URL    = "https://threejs.org/examples/textures/hardwood2_diffuse.jpg";
const EMISSIVE_MAP_URL= "https://threejs.org/examples/textures/lava/lavatile.jpg";

function createAlphaTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(
    size / 2, size / 2, 10,
    size / 2, size / 2, size / 2
  );
  gradient.addColorStop(0, "white");
  gradient.addColorStop(1, "black");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// ── Nota musical flotante 
const NOTE_SYMBOLS = ["♩", "♪", "♫", "♬"];

function FloatingNote({ symbol, startPos, onDone }) {
  const ref = useRef();
  const elapsed = useRef(0);
  const DURATION = 2.2;

  useFrame((_, delta) => {
    elapsed.current += delta;
    if (!ref.current) return;
    const t = elapsed.current / DURATION;
    ref.current.position.y = startPos[1] + t * 3;
    ref.current.position.x = startPos[0] + Math.sin(t * 6) * 0.4;
    ref.current.material.opacity = Math.max(0, 1 - t);
    if (elapsed.current >= DURATION) onDone();
  });

  return (
    <Text
      ref={ref}
      position={startPos}
      fontSize={0.45}
      color="#ffe066"
      anchorX="center"
      anchorY="middle"
      material-transparent
      material-opacity={1}
    >
      {symbol}
    </Text>
  );
}

// ── Función para reproducir un tono con Web Audio API ────────────────────────
const NOTE_FREQS = [261.63, 329.63, 392.0, 523.25]; // C4 E4 G4 C5
let audioCtx = null;

function playTone(freq = 440, duration = 0.4) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

// ── Objeto principal ──────────────────────────────────────────────────────────
let noteId = 0;

function MusicSphere({ onSpawnNote }) {
  const meshRef = useRef();
  const baseMap    = useLoader(TextureLoader, BASE_MAP_URL);
  const emissiveMap= useLoader(TextureLoader, EMISSIVE_MAP_URL);
  const alphaMap   = useRef(createAlphaTexture()).current;

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.4;
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    // Genera 3 notas aleatorias
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      const r = 0.6;
      const pos = [
        Math.cos(angle) * r,
        1.0 + Math.random() * 0.5,
        Math.sin(angle) * r,
      ];
      const freq = NOTE_FREQS[Math.floor(Math.random() * NOTE_FREQS.length)];
      playTone(freq);
      onSpawnNote(pos, NOTE_SYMBOLS[Math.floor(Math.random() * NOTE_SYMBOLS.length)]);
    }
  };

  return (
    <mesh ref={meshRef} onClick={handleClick} castShadow>
      <sphereGeometry args={[1.2, 64, 64]} />
      <meshStandardMaterial
        map={baseMap}
        alphaMap={alphaMap}
        transparent={true}
        emissive={new THREE.Color(0xff6600)}
        emissiveMap={emissiveMap}
        emissiveIntensity={0.6}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// ── Escena principal ──────────────────────────────────────────────────────────
function Scene() {
  const [notes, setNotes] = useState([]);

  const spawnNote = (pos, symbol) => {
    const id = noteId++;
    setNotes((prev) => [...prev, { id, pos, symbol }]);
  };

  const removeNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <pointLight position={[-3, 3, -3]} intensity={0.8} color="#6688ff" />

      <MusicSphere onSpawnNote={spawnNote} />

      {notes.map((n) => (
        <FloatingNote
          key={n.id}
          symbol={n.symbol}
          startPos={n.pos}
          onDone={() => removeNote(n.id)}
        />
      ))}

      <OrbitControls />
    </>
  );
}

export default function Lab_Ejercicio3() {
  return (
    <div style={{ width: "100%", height: "calc(100vh - 80px)" }}>
      <h4 style={{ color: "white", textAlign: "center", padding: "10px 0" }}>
        Lab Ejercicio 3 – Map · AlphaMap · EmissiveMap · Clic → Notas musicales 🎵
      </h4>
      <Canvas
        shadows
        camera={{ position: [0, 1, 5], fov: 50 }}
        style={{ background: "#0a0a1a" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
