
import { useRef } from "react";

export default function ProfileForm({ perfil, setPerfil }) {

  //  Referencias para activar los inputs tipo color desde botones personalizados
  const colorPrimarioRef = useRef(null);
  const colorSecundarioRef = useRef(null);

  //  Función para manejar cambios en los inputs normales (texto, textarea, color)
  const handleChange = (e) => {
    const { name, value } = e.target;

    setPerfil({
      ...perfil,        // Mantiene lo que ya tenía el estado
      [name]: value     // Actualiza solo la propiedad que cambió
    });
  };

  //  Función para manejar los checkboxes de redes sociales
  const handleCheckbox = (index) => {
    const nuevasRedes = perfil.redes.map((red, i) =>
      i === index
        ? { ...red, activo: !red.activo } // Cambia true/false
        : red
    );

    setPerfil({
      ...perfil,
      redes: nuevasRedes
    });
  };

  return (
    <div className="form">
      <h2>Personalizar Perfil</h2>

      {/* Nombre */}
      <h3>Nombre</h3>
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={perfil.nombre}
        onChange={handleChange}
      />

      {/* Rol */}
      <h3>Profesión</h3>
      <input
        type="text"
        name="rol"
        placeholder="Rol o Profesión"
        value={perfil.rol}
        onChange={handleChange}
      />
      {/* Descripción */}
      <h3>Descripción</h3>
      <textarea
        name="descripcion"
        placeholder="Descripción corta"
        value={perfil.descripcion}
        onChange={handleChange}
      />
      {/* URL Imagen */}
        <h3>URL de la Imagen</h3>
      <input
        type="text"
        name="imagen"
        placeholder="URL de la imagen"
        value={perfil.imagen}
        onChange={handleChange}
      />

      {/* COLOR PRIMARIO */}
      
      <br />
      <div className="color-wrapper">
        <button
          type="button"
          className="color-btn"
          style={{ backgroundColor: perfil.colorPrimario }}
          onClick={() => colorPrimarioRef.current.click()}
        >
          Color Primario
        </button>

        <input
          type="color"
          name="colorPrimario"
          value={perfil.colorPrimario}
          onChange={handleChange}
          ref={colorPrimarioRef}
          className="color-hidden"
        />
      </div>

      {/* COLOR SECUNDARIO */}
      <br />
      <div className="color-wrapper">
        <button
          type="button"
          className="color-btn"
          style={{ backgroundColor: perfil.colorSecundario }}
          onClick={() => colorSecundarioRef.current.click()}
        >
          Color Secundario
        </button>

        <input
          type="color"
          name="colorSecundario"
          value={perfil.colorSecundario}
          onChange={handleChange}
          ref={colorSecundarioRef}
          className="color-hidden"
        />
      </div>

      {/* REDES SOCIALES */}
      <h3>Redes Sociales</h3>

      <div className="checkbox-group">
        {perfil.redes.map((red, index) => (
          <div className="checkbox-item" key={index}>
            <input
              type="checkbox"
              checked={red.activo}
              onChange={() => handleCheckbox(index)}
            />
            <span>{red.nombre}</span>
          </div>
        ))}
      </div>

    </div>
  );
}