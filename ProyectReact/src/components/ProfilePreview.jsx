export default function ProfilePreview({ perfil }) {
  return (
    <div
      className="preview"
      style={{
        backgroundColor: perfil.colorSecundario,
        borderTop: `5px solid ${perfil.colorPrimario}`
      }}
    >
      <img
        src={perfil.imagen || "https://via.placeholder.com/150"}
        alt="Imagen de perfil"
        className="avatar"
      />

      <h2
        className="preview-nombre"
        style={{ color: perfil.colorPrimario }}
      >
        {perfil.nombre || "Tu Nombre"}
      </h2>

      <h4 className="preview-rol" style={{ color: perfil.colorPrimario }}>
        {perfil.rol || "Tu profesión"}
      </h4>

      <p className="preview-descripcion " style={{ color: perfil.colorPrimario }}>
        {perfil.descripcion || "Aquí va tu descripción..."}
      </p>

      <div className="redes">
        {perfil.redes
          ?.filter((red) => red.activo)
          .map((red, index) => (
            <button
              key={index}
              className="btn-red"
              style={{ backgroundColor: perfil.colorPrimario }}
            >
              {red.nombre}
            </button>
          ))}
      </div>
    </div>
  );
}