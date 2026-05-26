import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";
import logo from "../assets/pizzeria_olympia_logo.png";
import { API_URL } from "../config";

export default function Dashboard() {

  const [pizzas, setPizzas] = useState([]);
  
  const [pedidos, setPedidos] = useState([]);
  const [verPedidos, setVerPedidos] =
    useState(false);

  const navigate = useNavigate();


  useEffect(() => {

    obtenerPizzas();
    obtenerPedidos();

  }, []);

  const obtenerPizzas = async () => {

    try {

      const response = await fetch(
        `${API_URL}/pizzas`
      );

      const data = await response.json();

      setPizzas(data);

    } catch (error) {

      console.error(error);

    }
  };

const obtenerPedidos = async () => {

  try {

    const usuario =
      localStorage.getItem("user");

    const response = await fetch(
      `${API_URL}/pedidos/${usuario}`
    );

    const data = await response.json();

    setPedidos(data);

  } catch (error) {

    console.error(error);

  }
};

  // -------------------------
  // AGREGAR AL CARRITO
  // -------------------------
  const agregarCarrito = async (pizza) => {

    try {

      const usuario =
        localStorage.getItem("user");

      const response = await fetch(
        `${API_URL}/carrito`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            usuario: usuario,
            pizza_id: pizza.id,
            nombre: pizza.nombre,
            precio: pizza.precio,
            cantidad: 1,
            imagen: pizza.imagen
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        alert("Pizza agregada 🍕");

      } else {

        alert(data.error);

      }

    } catch (error) {

      console.error(error);

    }
  };

  const cerrarSesion = () => {

  localStorage.removeItem("user");

  localStorage.removeItem("admin");

  navigate("/");

};

  return (
    <>

      {/* BORDES */}
      <div className="zigzag-top"></div>
      <div className="zigzag-bottom"></div>

      <div className="dashboard">

        {/* HEADER */}
        <header className="header">

          <div className="logo">

            <img
              src={logo}
              alt="logo"
            />

            <span>
              Pizzeria Olympia
            </span>

          </div>

          <nav className="nav">

            <Link to="/menu">
              Menú
            </Link>

            <Link to="/carrito">
              Carrito
            </Link>

            <button
            className="btn-pedidos"
            onClick={() =>
              setVerPedidos(true)
            }
            >
            Mis Pedidos
          </button>

            <button
              onClick={cerrarSesion}
              className="btn-logout"
            >
              Cerrar Sesión
            </button>

          </nav>

        </header>

        {/* CAROUSEL */}
        <div
          id="pizzaCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >

          <div className="carousel-inner">

            <div className="carousel-item active">

              <img
                src="https://images8.alphacoders.com/369/369063.jpg"
                className="d-block w-100"
                style={{
                  height: "300px",
                  objectFit: "cover",
                  borderRadius: "15px"
                }}
                alt="pizza"
              />

            </div>

            <div className="carousel-item">

              <img
                src="https://cdn.pixabay.com/photo/2017/02/15/10/57/pizza-2068272_1280.jpg"
                className="d-block w-100"
                style={{
                  height: "300px",
                  objectFit: "cover",
                  borderRadius: "15px"
                }}
                alt="pizza"
              />

            </div>

            <div className="carousel-item">

              <img
                src="https://images.unsplash.com/photo-1594007654729-407eedc4be65"
                className="d-block w-100"
                style={{
                  height: "300px",
                  objectFit: "cover",
                  borderRadius: "15px"
                }}
                alt="pizza"
              />

            </div>

          </div>

          {/* CONTROLES */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#pizzaCarousel"
            data-bs-slide="prev"
          >

            <span className="carousel-control-prev-icon"></span>

          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#pizzaCarousel"
            data-bs-slide="next"
          >

            <span className="carousel-control-next-icon"></span>

          </button>

        </div>

        {/* PIZZAS */}
        <section>

          <h2 className="section-title">
            Nuestras Pizzas
          </h2>

          <div className="pizzas-grid">

            {[...pizzas].sort(()=>Math.random() - 0.5).slice(0, 3).map((pizza) => (

              <div
                key={pizza.id}
                className="pizza-card"
              >

                <img
                  src={pizza.imagen}
                  alt={pizza.nombre}
                  className="pizza-img"
                />

                <div className="pizza-info">

                  <h3>
                    {pizza.nombre}
                  </h3>

                  <p className="price">
                    ${pizza.precio}
                  </p>

                  <button
                    className="btn-add"
                    onClick={() =>
                      agregarCarrito(pizza)
                    }
                  >
                    Agregar al Carrito
                  </button>

                </div>

              </div>

            ))}

          </div>

        </section>

         {/* MODAL PEDIDOS */}
        {verPedidos && (

          <div className="modal-bg">

            <div className="modal-pedidos">

              <h2>
                📦 Mis Pedidos
              </h2>

              {pedidos.length === 0 ? (

                <p>
                  No tienes pedidos
                </p>

              ) : (

                pedidos.map((pedido) => (

                  <div
                    key={pedido.id}
                    className="pedido-card"
                  >

                    <h4>
                      Pedido #{pedido.id}
                    </h4>

                    <p>
                      <strong>Total:</strong>
                      ${pedido.total}
                    </p>

                    <p>
                      <strong>Estado:</strong>
                      {pedido.estado}
                    </p>

                    <p>
                      <strong>Fecha:</strong>
                      {pedido.fecha}
                    </p>

                  </div>

                ))

              )}

              <button
                className="btn-close-modal"
                onClick={() =>
                  setVerPedidos(false)
                }
              >
                Cerrar
              </button>

            </div>

          </div>

        )}

        {/* FOOTER */}
        <footer className="footer">

          <p>
            © 2026 Pizzeria Olympia.
            Todos los derechos reservados.
          </p>

        </footer>

      </div>

    </>
  );
}

