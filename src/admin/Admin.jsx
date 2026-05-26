import { useState, useEffect } from "react";
import TablaPizzas from "./TablaPizzas";
import ModalPizza from "./ModalPizza";
import "./admin.css";
import { API_URL } from "../config";

const PIZZA_VACIA = {
  nombre: "",
  precio: "",
  imagen: ""
};

export default function Admin() {

  // =========================
  // STATES
  // =========================

  const [pizzas, setPizzas] = useState([]);

  const [pedidos, setPedidos] = useState([]);

  const [verModal, setVerModal] = useState(false);

  const [pizzaActual, setPizzaActual] =
    useState(PIZZA_VACIA);

  // =========================
  // USE EFFECT
  // =========================

  useEffect(() => {

    obtenerPizzas();

    obtenerPedidos();

  }, []);

  // =========================
  // OBTENER PIZZAS
  // =========================

  const obtenerPizzas = async () => {

    try {

      const response = await fetch(
        `${API_URL}/pizzas`
      );

      const data = await response.json();

      setPizzas(data);

    } catch (error) {

      console.error(
        "ERROR AL OBTENER PIZZAS:",
        error
      );

    }
  };

  // =========================
  // OBTENER PEDIDOS
  // =========================

  const obtenerPedidos = async () => {

    try {

      const response = await fetch(
        `${API_URL}/pedidos`
      );

      const data = await response.json();

      setPedidos(data);

    } catch (error) {

      console.error(
        "ERROR AL OBTENER PEDIDOS:",
        error
      );

    }
  };

  // =========================
  // ABRIR MODAL
  // =========================

  const abrirNuevo = () => {

    setPizzaActual(PIZZA_VACIA);

    setVerModal(true);

  };

  // =========================
  // EDITAR PIZZA
  // =========================

  const editarPizza = (pizza) => {

    setPizzaActual(pizza);

    setVerModal(true);

  };

  const eliminarPizza = async (id) => {

    try {

      await fetch(
        `${API_URL}/pizzas/${id}`,
        {
          method: "DELETE",
        }
      );

      obtenerPizzas();

    } catch (error) {

      console.error(error);

    }
  };

  // =========================
  // GUARDAR PIZZA
  // =========================

  const guardarPizza = async (pizza) => {

    try {

      if (pizza.id) {

        await fetch(
          `${API_URL}/pizzas/${pizza.id}`,
          {

            method: "PUT",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify(pizza),

          }
        );

      } else {

        await fetch(
          `${API_URL}/pizzas`,
          {

            method: "POST",

            headers: {
              "Content-Type": "application/json",
            },

            body: JSON.stringify(pizza),

          }
        );

      }

      obtenerPizzas();

      setVerModal(false);

    } catch (error) {

      console.error(error);

    }
  };


  const cambiarEstado = async (id, estado) => {

    try {

      const response = await fetch(
        `${API_URL}/pedidos/${id}`,
        {

          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            estado,
          }),

        }
      );

      const data = await response.json();

      console.log(data);

      obtenerPedidos();

    } catch (error) {

      console.error(error);

    }
  };


  return (

    <div className="admin-container">

      <h1> Panel Admin - Pizzas</h1>

      {/* HEADER */}
      <div className="menu-header">

        <h3> Menú de Pizzas disponibles </h3>

        <div className="pizza-count">

          <span>PIZZAS</span>

          <strong>{pizzas.length}</strong>

        </div>

      </div>

      {/* BOTON NUEVA */}
      <button
        className="btn-add"
        onClick={abrirNuevo}
      >
        + Nueva Pizza
      </button>

      {/* TABLA PIZZAS */}
      <TablaPizzas
        pizzas={pizzas}
        alEditar={editarPizza}
        alEliminar={eliminarPizza}
      />

      {/* SEPARADOR */}
      <hr style={{ margin: "50px 0" }} />

      {/* PEDIDOS */}
      <h2>📦 Pedidos</h2>

      <div className="table-responsive">

        <table className="table table-bordered table-striped">

          <thead>

            <tr>

              <th>ID</th>

              <th>Cliente</th>

              <th>Total</th>

              <th>Estado</th>

              <th>Fecha</th>

            </tr>

          </thead>

          <tbody>

            {pedidos.map((pedido) => (

              <tr key={pedido.id}>

                <td>{pedido.id}</td>

                <td>{pedido.usuario}</td>

                <td>${pedido.total}</td>

                <td>

                  <select
                    value={pedido.estado || ""}
                    onChange={(e) =>
                      cambiarEstado(
                        pedido.id,
                        e.target.value
                      )
                    }
                  >

                    <option value="Confirmación">
                      Confirmación
                    </option>

                    <option value="Preparacion">
                      Preparacion
                    </option>

                    <option value="Listo">
                      Listo
                    </option>

                    <option value="Recogido">
                      Recogido
                    </option>

                  </select>

                </td>

                <td>{pedido.fecha}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* MODAL */}
      {verModal && (

        <ModalPizza
          pizza={pizzaActual}
          alGuardar={guardarPizza}
          alCancelar={() => setVerModal(false)}
        />

      )}

    </div>
  );
}

