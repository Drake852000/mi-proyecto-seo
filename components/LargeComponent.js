// components/LargeComponent.js
export default function LargeComponent() {
  return (
    <div
      style={{
        backgroundColor: "#1e293b", // azul gris oscuro
        padding: "2rem",
        borderRadius: "1rem",
        color: "#f1f5f9",
        boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
        marginTop: "1.5rem",
        border: "1px solid #334155",
      }}
    >
      <h2 style={{ marginBottom: "0.5rem", fontSize: "1.8rem" }}>
        Componente Cargado Dinámicamente
      </h2>
      <p style={{ fontSize: "1.1rem", opacity: 0.9 }}>
        Este componente se carga solo cuando es necesario gracias al lazy loading.
      </p>
    </div>
  );
}
