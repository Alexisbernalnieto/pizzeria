import { Link } from "react-router-dom";
import { useRef, useEffect, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import "./carrito.css";
import { API_URL } from "../config";

export default function Carrito() {

  const carritoRef = useRef(null);

  const [productos, setProductos] = useState([]);

  useEffect(() => {

    obtenerCarrito();

  }, []);

  const obtenerCarrito = async () => {

    try {

      const usuario = localStorage.getItem("user");

      console.log("USUARIO LOCALSTORAGE:", usuario);

      const response = await fetch(
        `${API_URL}/carrito/${usuario}`
      );

      const data = await response.json();

      console.log("DATOS RECIBIDOS:", data);

      setProductos(data);

    } catch (error) {

      console.error("ERROR CARRITO:", error);

    }
  };

  // TOTAL
  const total = productos.reduce( 
    (acc, item) => acc + item.precio, 0
  );
  // PDF
  const generarPDF = () => {
    const input = carritoRef.current;
    if (!input) return;
    html2canvas(input).then((canvas) => {

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 208;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(
        imgData,
        "PNG",
        0,
        0,
        imgWidth,
        imgHeight
      );

      pdf.save("ticket_olympia.pdf");

    });
  };

  const confirmarPedido = async () => {
  try {
    const usuario = localStorage.getItem("user");
    const response = await fetch(
      `${API_URL}/confirmar-pedido`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          usuario,
        }),
      }
    );
    const data = await response.json();
    alert(data.mensaje);
    obtenerCarrito();
  } catch (error) {
    console.error(error);
  }
};

  return (

    <div style={{ background: "#f8f9fa", minHeight: "100vh" }}>

      {/* NAVBAR */}
      <nav
        className="navbar navbar-dark"
        style={{ backgroundColor: "#1B4332" }}
      >

        <div className="container-fluid">

          <span className="navbar-brand fw-bold">
            🍕 Olympia Pizza
          </span>

          <div>

            <Link
              to="/dashboard"
              className="btn btn-outline-light me-2"
            >
              Inicio
            </Link>

            <Link
              to="/menu"
              className="btn btn-outline-light"
            >
              Menú
            </Link>

          </div>

        </div>

      </nav>

      {/* CONTENIDO */}
      <div className="container mt-4">

        <div
          ref={carritoRef}
          className="p-4 bg-white shadow rounded"
          style={{
            maxWidth: "500px",
            margin: "auto"
          }}
        >

          <h3 className="text-center brand-font">
            🍕 Olympia Pizza
          </h3>

          <p className="text-center text-muted">
            Ticket de Compra
          </p>

          <hr />

          <table className="table">

            <thead>

              <tr>
                <th>Producto</th>
                <th>$</th>
                <th>Cant.</th>
              </tr>

            </thead>

            <tbody>

              {productos.length > 0 ? (

                productos.map((item) => (

                  <tr key={item.id}>

                    <td>{item.nombre}</td>

                    <td>${item.precio}</td>

                    <td>

                  <button
                    className="btn btn-sm btn-danger me-2"
                    onClick={async () => {

                      await fetch(
                        `${API_URL}/carrito/restar/${item.id}`,
                        {
                          method: "PUT"
                        }
                      );

                      obtenerCarrito();

                    }}
                  >
                    -
                  </button>

                  {item.cantidad}

                  <button
                    className="btn btn-sm btn-success ms-2"
                    onClick={async () => {

                      await fetch(
                        `${API_URL}/carrito/sumar/${item.id}`,
                        {
                          method: "PUT"
                        }
                      );
                      obtenerCarrito();
                    }}
                  >
                    +
                  </button>
                </td>
                                  </tr>

                                ))

              ) : (

                <tr>

                  <td colSpan="3" className="text-center">
                    Carrito vacío 🍕
                  </td>

                </tr>

              )}

            </tbody>

          </table>

          <hr />

          <h5 className="text-end">
            Total: ${total}
          </h5>

          <p className="text-center mt-3 text-muted">
            Gracias por su compra 🍕
          </p>

        </div>

        {productos.length > 0 && (

          <div className="text-center mt-4">

            <button
              className="btn btn-danger fw-bold"
              onClick={generarPDF}
            >
              Descargar Ticket
            </button>

            <button
              className="btn btn-success fw-bold ms-3"
              onClick={confirmarPedido}
            >
              Confirmar Pedido
            </button>

          </div>

        )}

      </div>

    </div>
  );
}
