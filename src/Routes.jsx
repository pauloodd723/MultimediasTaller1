// src/app/router.jsx  
import React from "react";
import Inicio from "./pages/Inicio";
import Ejercicio2 from "./pages/Ejercicio2";
import Ejercicio3 from "./pages/Ejercicio3";
import Ejercicio4 from "./pages/Ejercicio4";
import Ejercicio5 from "./pages/Ejercicio5";

// Laboratorio
import Lab_Ejercicio1 from "./pages/Lab_Ejercicio1";
import Lab_Ejercicio2 from "./pages/Lab_Ejercicio2";
import Lab_Ejercicio3 from "./pages/Lab_Ejercicio3";
import Lab_Ejercicio4 from "./pages/Lab_Ejercicio4";
import Lab_Ejercicio5 from "./pages/Lab_Ejercicio5";
import Lab_Ejercicio6 from "./pages/Lab_Ejercicio6";

const routes = [
  { path: "/", element: <Inicio />, index: true },

  // Prácticas 1
  { path: "ejercicio2", element: <Ejercicio2 /> },
  { path: "ejercicio3", element: <Ejercicio3 /> },
  { path: "ejercicio4", element: <Ejercicio4 /> },
  { path: "ejercicio5", element: <Ejercicio5 /> },

  // Laboratorio
  { path: "lab1", element: <Lab_Ejercicio1 /> },
  { path: "lab2", element: <Lab_Ejercicio2 /> },
  { path: "lab3", element: <Lab_Ejercicio3 /> },
  { path: "lab4", element: <Lab_Ejercicio4 /> },
  { path: "lab5", element: <Lab_Ejercicio5 /> },
  { path: "lab6", element: <Lab_Ejercicio6 /> },
];

export default routes;
