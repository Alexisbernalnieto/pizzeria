import { useState, useEffect } from "react";

export default function ModalPizza({ pizza, alGuardar, alCancelar }) {

  const [form, setForm] = useState(pizza);

  useEffect(() => {
    setForm(pizza);
  }, [pizza]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="pizza-modal-bg">
      <div className="pizza-modal">

        <h3>
          {form.id ? "Editar Pizza " : "Nueva Pizza "}
        </h3>

        {/* NOMBRE */}
        <input
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
        />

        {/* PRECIO */}
        <input
          name="precio"
          type="number"
          placeholder="Precio"
          value={form.precio}
          onChange={handleChange}
        />

        {/* IMAGEN */}
        <input
          name="imagen"
          placeholder="URL de imagen"
          value={form.imagen}
          onChange={handleChange}
        />

        {/* PREVIEW */}
        {form.imagen && (
          <img
            src={form.imagen}
            alt="preview"
            style={{
              width: "100%",
              height: "180px",
              objectFit: "cover",
              borderRadius: "12px",
              marginTop: "10px"
            }}
          />
        )}

        {/* BOTONES */}
        <div className="pizza-modal-buttons">

          <button onClick={alCancelar}>
            Cancelar
          </button>

          <button onClick={() => alGuardar(form)}>
            Guardar
          </button>

        </div>

      </div>

    </div>
  );
}