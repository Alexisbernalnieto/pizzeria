import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./menu.css";
import logo from "../assets/pizzeria_olympia_logo.png";
import { API_URL } from "../config";
export default function Menu() {

const [pizzas, setPizzas] = useState([]);

useEffect(() => {
  obtenerPizzas();
}, []);

const obtenerPizzas = async () => {

  try {

    const response = await fetch(`${API_URL}/pizzas`);

    const data = await response.json();

    setPizzas(data);
    console.log("MENU:", data);

  } catch (error) {
    console.error(error);
  }
};
  console.log("PIZZAS STATE:", pizzas);

  const agregarAlCarrito = async (pizza) => { 
    try { 
      const usuario = localStorage.getItem("user"); 
      const response = await fetch(`${API_URL}/carrito`, {
        method: "POST", 
        headers: { "Content-Type": "application/json", }, 
        body: JSON.stringify({ usuario: usuario, 
          pizza_id: pizza.id, nombre: pizza.nombre, 
          precio: pizza.precio, cantidad: 1, 
          imagen: pizza.imagen 
        }), 
      }); 
      const data = await response.json(); 
      if (response.ok) { 
        alert("Pizza agregada al carrito 🍕"); } 
        else { 
          alert(data.error); } 
        } 
        catch (error) { 
          console.error(error); 
          alert("Error al agregar al carrito"); 
        } };

  return (
    <>
      <div className="zigzag-top"></div>
      <div className="zigzag-bottom"></div>

      <div className="menu-container">

        {/* NAVBAR */}
        <header className="menu-header">
                  <div className="logo">
          <img src={logo} alt="logo" />
          <span>Pizzeria Olympia</span>
        </div>

          

          <nav>
            <Link to="/dashboard">Inicio</Link>
            <Link to="/carrito">Carrito</Link>
          </nav>
        </header>

        {/* TÍTULO */}
        <h1 className="menu-title">Nuestro Menú</h1>

        {/* GRID */}
        <div className="menu-grid">
          {pizzas.map((pizza) => (
            <div key={pizza.id} className="menu-card">

              <img src={pizza.imagen} alt={pizza.nombre} />

              <div className="menu-info">
                <h3>{pizza.nombre}</h3>
                <p className="precio">${pizza.precio}</p>
                
                <button
                  className="btn-add"
                  onClick={() => agregarAlCarrito(pizza)}
                >
                  Agregar al carrito
                </button>


              </div>

            </div>
          ))}
        </div>

      </div>
    </>
  );
}