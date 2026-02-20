import { useState, useEffect } from "react";
import ProfileForm from "./components/profileForm"; 
import ProfilePreview from "./components/ProfilePreview";
import "./App.css";
export default function App() {

  // 🔹 Estado principal del perfil (objeto completo)
  const [perfil, setPerfil] = useState(() => {
    const guardado = localStorage.getItem("perfil");
    return guardado
      ? JSON.parse(guardado)
      : {
          nombre: "",
          rol: "",
          descripcion: "",
          imagen: "",
          colorPrimario: "#1DA1F2",
          colorSecundario: "#ffffff",
          redes: [
            { nombre: "Facebook", activo: true },
            { nombre: "Instagram", activo: true },
            { nombre: "LinkedIn", activo: false }
          ]
        };
  });

  // 🔹 useEffect para guardar automáticamente en localStorage cuando cambie el perfil
  useEffect(() => {
    localStorage.setItem("perfil", JSON.stringify(perfil));
  }, [perfil]);

  return (
    <div className="container">
      <ProfileForm perfil={perfil} setPerfil={setPerfil} />
      <ProfilePreview perfil={perfil} />
    </div>
  );
}