import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./login.css";
import logo from "../assets/pizzeria_olympia_logo.png";
import { API_URL } from "../config";

export default function Login() {
  const [focusedInput, setFocusedInput] = useState(null);

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // Limpiar cualquier sesión previa antes de iniciar una nueva
    localStorage.removeItem("user");
    localStorage.removeItem("admin");

    const ADMIN_EMAIL = "olympia123@gmail.com";

    //  ADMIN DIRECTO (sin backend)
    if (correo === ADMIN_EMAIL) {
      localStorage.setItem("admin", "true");
      localStorage.setItem("user", "admin");
      navigate("/admin");
      return;
    }

    //  LOGIN REAL CON FLASK
      try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        correo,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      //  distinguir admin desde backend (mejor práctica)
      if (data.admin) {
        localStorage.setItem("admin", "true");
        navigate("/admin");
      } else {
        localStorage.setItem("user", correo);
        navigate("/dashboard");
      }

      alert("Login exitoso :D");

    } else {
      alert(data.error);
    }

  } catch (error) {
    console.error(error);
    alert("Error de conexión con el servidor");
  }
};

  return (
    <>
      <div className="pattern-top"></div>
      <div className="pattern-bottom"></div>

      <div className="login-container">
        <div className="decorative-bg">
          <div className="leaf leaf-1"></div>
          <div className="leaf leaf-2"></div>
          <div className="leaf leaf-3"></div>
          <div className="leaf leaf-4"></div>
        </div>

        <div className="login-card">

          <div className="logo-container">
            <div className="logo-wrapper">
              <img src={logo} alt="Olympia Pizza Logo" className="brand-logo" />
            </div>
            <h1 className="brand-title">Pizzeria Olympia</h1>
            <p className="brand-subtitle">El sabor de los dioses</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">

            {/* CORREO */}
            <div className={`input-group ${focusedInput === 'email' ? 'focused' : ''}`}>
              <input
                type="email"
                placeholder="Tu correo electrónico"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className={`input-group ${focusedInput === 'password' ? 'focused' : ''}`}>
              <input
                type="password"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                required
              />
            </div>

            <div className="remember-forgot">
              <Link to="/psw" className="forgot-link">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <button type="submit" className="login-button">
              <span>Ingresar</span>
            </button>

          </form>

          <div className="login-footer">
            <p>
              ¿No tienes cuenta? <Link to="/Register">Regístrate aquí</Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}