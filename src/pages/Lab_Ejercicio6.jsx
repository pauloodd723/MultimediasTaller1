
import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";


const INSPECTOR_MODE = true;
const MODEL_PATH    = "public/assets/compuestos/LivingRoom.glb";
const VIDEO_PATH    = "public/assets/video.mp4";
const AUDIO_PATH    = "public/assets/ambiente.mp3";
const TV_MESH_NAME  = "Cube011_Cube025-Mesh_1";    
const AUDIO_MESH_NAME = "Cube008_Cube019-Mesh";  

// ── Textura de video para la pantalla del TV ──────────────────────
function useVideoTexture(src) {
  const videoRef = useRef(null);
  const textureRef = useRef(null);

  if (!videoRef.current) {
    const video = document.createElement("video");
    video.src = src;
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;
    video.autoplay = true;
    video.play().catch(() => {});
    videoRef.current = video;
    textureRef.current = new THREE.VideoTexture(video);
    textureRef.current.minFilter = THREE.LinearFilter;
    textureRef.current.magFilter = THREE.LinearFilter;
  }

  return textureRef.current;
}

// ── Escena con el modelo Living Room ─────────────────────────────
function LivingRoomScene({ onAudioToggle }) {
  const { scene } = useGLTF(MODEL_PATH);
  const videoTexture = useVideoTexture(VIDEO_PATH);
  const [hovered, setHovered] = useState(null);

  // Aplica video texture a la malla del TV
  useEffect(() => {
    scene.traverse((obj) => {
      if (obj.isMesh && obj.name === TV_MESH_NAME) {
        obj.material = new THREE.MeshBasicMaterial({ map: videoTexture });
      }
    });
  }, [scene, videoTexture]);

  const handleClick = (e) => {
    e.stopPropagation();
    if (e.object.name === AUDIO_MESH_NAME) {
      onAudioToggle();
    }
  };

  const handlePointerOver = (e) => {
    if (e.object.name === AUDIO_MESH_NAME) {
      document.body.style.cursor = "pointer";
      setHovered(e.object.name);
    }
  };

  const handlePointerOut = () => {
    document.body.style.cursor = "auto";
    setHovered(null);
  };

  return (
    <primitive
      object={scene}
      scale={1}
      position={[0, -1, 0]}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    />
  );
}

// ── Audio controller ──────────────────────────────────────────────
function useAudio(src) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    audioRef.current = new Audio(src);
    audioRef.current.loop = true;
    return () => {
      audioRef.current.pause();
      audioRef.current = null;
    };
  }, [src]);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying((p) => !p);
  };

  return { playing, toggle };
}

export default function Lab_Ejercicio6() {
  const { playing, toggle } = useAudio(AUDIO_PATH);

  return (
    <div style={{ width: "100%", height: "calc(100vh - 80px)" }}>
      <h4 style={{ color: "white", textAlign: "center", padding: "10px 0" }}>
        Lab Ejercicio 6 Living Room · TV con video · Clic en "{AUDIO_MESH_NAME}" para audio
        &nbsp;
        <span style={{ color: playing ? "#66ff99" : "#888" }}>
          {playing ? "🔊 Audio ON" : "🔇 Audio OFF"}
        </span>
      </h4>
      <Canvas
        shadows
        camera={{ position: [0, 2, 7], fov: 55 }}
        style={{ background: "#111" }}
      >
        {/* Iluminación de sala */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={0.8} castShadow />
        <pointLight position={[0, 3, 0]} intensity={0.4} color="#ffe0a0" />

        {/* Modelo */}
        <LivingRoomScene onAudioToggle={toggle} />

        <OrbitControls />
      </Canvas>
    </div>
  );
}
