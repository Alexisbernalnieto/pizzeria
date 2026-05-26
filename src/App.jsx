import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react"; 

import Login from "./auth/login";
import Dashboard from "./pages/Dashboard";
import Menu from "./pages/Menu";
import Carrito from "./pages/Carrito";
import Register from "./auth/register";
import Psw from "./auth/psw";
import Admin from "./admin/Admin";

export default function App() {

  const [pizzas, setPizzas] = useState([
    { id: 1, nombre: "Pepperoni", precio: "$250.00", imagen: "https://www.sortirambnens.com/wp-content/uploads/2019/02/pizza-de-peperoni.jpg" },
    { id: 2, nombre: "Hawaiana", precio: "$250.00", imagen: "https://th.bing.com/th/id/R.d146926820118386c3987b97b8ca89c3?rik=k0zLWssCH%2bTFIw&pid=ImgRaw&r=0" },
    { id: 3, nombre: "Vegetariana", precio: "$330.00", imagen: "https://www.silviocicchi.com/pizzachef/wp-content/uploads/2015/02/v2-1024x576.jpg" },
    { id: 4, nombre: "Cuatro Quesos", precio: "$240.00", imagen: "https://www.novachef.es/media/images/pizza-cuatro-quesos.jpg" },
    { id: 5, nombre: "Mexicana", precio: "$300.00", imagen: "https://www.gastrolabweb.com/u/fotografias/m/2021/2/9/f1280x720-8328_140003_5050.jpg" },
    { id: 6, nombre: "BBQ Chicken", precio: "$380.00", imagen: "https://therecipemingle.com/wp-content/uploads/2025/04/salah_pu8659_BBQ_Chicken_Pizza_a_cheesy_smoky_and_slightly_ta_1d207187-119f-4bb2-8a86-42110ea48c6f_2.png" },
    { id: 7, nombre: "Margherita", precio: "$270.00", imagen: "https://blog.swiggy.com/wp-content/uploads/2025/02/Image-2-Margherita-Pizza-modern-1024x538.webp" },
    { id: 8, nombre: "Carnes Frías", precio: "$285.00", imagen: "https://th.bing.com/th/id/R.e7abc3af76f978c043a54eb78361922f?rik=ezpk1k4TpYSttw&riu=http%3a%2f%2fcdn.shopify.com%2fs%2ffiles%2f1%2f0258%2f1512%2f2017%2fproducts%2fCarnes_Frias_1200x1200.jpg%3fv%3d1568050809" },
    { id: 9, nombre: "Especial Olympia", precio: "$400.00", imagen: "https://tse2.mm.bing.net/th/id/OIP.xdu8q1bZKSSjRJHX4vJHGwHaEo" }
  ]);

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/psw" element={<Psw />} />

        {/* 🔥 AQUÍ PASAMOS LAS PIZZAS */}
        <Route path="/dashboard" element={<Dashboard pizzas={pizzas} />} />
        <Route path="/menu" element={<Menu pizzas={pizzas} />} />
        <Route path="/carrito" element={<Carrito />} />

        {/* 🔥 ADMIN PUEDE MODIFICARLAS */}
        <Route path="/admin" element={<Admin pizzas={pizzas} setPizzas={setPizzas} />} />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}