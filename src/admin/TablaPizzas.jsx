export default function TablaPizzas({ pizzas, alEditar, alEliminar }) {

  return (
    <div className="pizzas-grid">

      {pizzas.map((pizza) => (

        <div key={pizza.id} className="pizza-card">

          {/* IMAGEN */}
          <img
            src={pizza.imagen}
            alt={pizza.nombre}
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
              borderRadius: "12px"
            }}
          />

          <div className="card-header">

            <h3>{pizza.nombre}</h3>

            <span className="precio">
              ${pizza.precio}
            </span>

          </div>

          <div className="card-actions">

            <button
              onClick={() => alEditar(pizza)}
              className="btn-icon"
              title="Editar"
            >
              ✏️
            </button>

            <button
              onClick={() => alEliminar(pizza.id)}
              className="btn-icon"
              title="Eliminar"
            >
              🗑️
            </button>

          </div>

        </div>

      ))}

    </div>
  );
}