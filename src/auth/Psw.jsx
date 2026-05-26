import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./login.css";
import logo from "../assets/pizzeria_olympia_logo.png";
import { API_URL } from "../config";

export default function Psw() {
  const [focusedInput, setFocusedInput] = useState(null);
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
const [password, setPassword] = useState("");
const [confirmar, setConfirmar] = useState("");

const handleSubmit = async (e) => {

  e.preventDefault();

  if (password !== confirmar) {

    alert("Las contraseñas no coinciden");

    return;
  }

  try {

    const response = await fetch(
      `${API_URL}/cambiar-password`,
      {

        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          correo,
          password,
        }),

      }
    );

    const data = await response.json();

    if (response.ok) {

      alert(
        "Contraseña actualizada correctamente :D"
      );

      navigate("/login");

    } else {

      alert(data.error);

    }

  } catch (error) {

    console.error(error);

    alert("Error del servidor");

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
            <h1 className="brand-title">Nueva contraseña</h1>
            <p className="brand-subtitle">Actualiza tu acceso </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="login-form">
            
          {/* CORREO */}
          <div className={`input-group ${focusedInput === 'email' ? 'focused' : ''}`}>

            <input
              type="email"
              placeholder="Tu correo"
              value={correo}
              onChange={(e) =>
                setCorreo(e.target.value)
              }
              onFocus={() =>
                setFocusedInput('email')
              }
              onBlur={() =>
                setFocusedInput(null)
              }
              required
            />

          </div>

            {/* NUEVA PASSWORD */}
            <div className={`input-group ${focusedInput === 'password' ? 'focused' : ''}`}>
            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
  }
                placeholder="Nueva contraseña"
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                required
              />
            </div>

            {/* CONFIRMAR PASSWORD */}
            <div className={`input-group ${focusedInput === 'confirm' ? 'focused' : ''}`}>
              <input
                type="password"
                value={confirmar}
                onChange={(e) =>
                  setConfirmar(e.target.value)
                }
                placeholder="Confirmar contraseña"
                onFocus={() => setFocusedInput('confirm')}
                onBlur={() => setFocusedInput(null)}
                required
              />
            </div>

            {/* BOTÓN */}
            <button type="submit" className="login-button">
              Actualizar contraseña
            </button>

          </form>

          {/* FOOTER */}
          <div className="login-footer">
            <p>
              <Link to="/login">Volver al login</Link>
            </p>
          </div>

        </div>
      </div>
    </>
  );
}
