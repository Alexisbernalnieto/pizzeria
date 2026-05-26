import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./login.css";
import logo from "../assets/pizzeria_olympia_logo.png";
import { API_URL } from "../config";

export default function Register() {
  const [focusedInput, setFocusedInput] = useState(null);

  
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

  
    if (password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

  
    console.log("ENVIANDO:", { nombre, email, password });

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
        nombre,
        correo: email,
        password,
      }),
      });

      const data = await response.json();

      console.log("RESPUESTA:", data);

      if (response.ok) {
        // Guardar identidad del usuario recién registrado y limpiar bandera de admin
        localStorage.removeItem("admin");
        localStorage.setItem("user", email);
        navigate("/dashboard");
      } else {
        alert(data.error || "Error al registrar");
      }

    } catch (error) {
      console.error("ERROR COMPLETO:", error);
      alert("Error de conexión con el servidor");
    }
  };

  return (
    <>
      <div className="pattern-top"></div>
      <div className="pattern-bottom"></div>

      <div className="login-container">
        <div className="login-card">

          {/* LOGO */}
          <div className="logo-container">
            <img src={logo} alt="logo" className="brand-logo" />
            <h1 className="brand-title">Crear Cuenta</h1>
            <p className="brand-subtitle">Únete a Olympia Pizza 🍕</p>
          </div>

          {/* FORM */}
          <form onSubmit={handleRegister} className="login-form">

            {/* NOMBRE */}
            <div className={`input-group ${focusedInput === 'name' ? 'focused' : ''}`}>
              <input
                type="text"
                placeholder="Nombre completo"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                onFocus={() => setFocusedInput('name')}
                onBlur={() => setFocusedInput(null)}
                required
              />
            </div>

            {/* EMAIL */}
            <div className={`input-group ${focusedInput === 'email' ? 'focused' : ''}`}>
              <input
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className={`input-group ${focusedInput === 'password' ? 'focused' : ''}`}>
              <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                required
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div className={`input-group ${focusedInput === 'confirm' ? 'focused' : ''}`}>
              <input
                type="password"
                placeholder="Confirmar contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onFocus={() => setFocusedInput('confirm')}
                onBlur={() => setFocusedInput(null)}
                required
              />
            </div>

            {/* BOTÓN */}
            <button type="submit" className="login-button">
              Registrarse
            </button>

          </form>

          {/* FOOTER */}
          <div className="login-footer">
            <p>
              ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}