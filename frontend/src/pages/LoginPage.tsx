import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { EyeOff } from "lucide-react";

import { useAuth } from "../hooks/useAuth";

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message ?? "No se pudo iniciar sesion";
  }

  return "No se pudo iniciar sesion";
}

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/tasks" replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await login({ email, password });
      navigate("/tasks", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-hero">
        <div className="login-hero-copy">
          <div className="login-brand">SIMPLEST PROJECT</div>
          <div>
            <h1>Gestiona tus tareas con seguridad y acceso protegido.</h1>
            <p>Ingresa para crear, editar y controlar tus pendientes desde un panel claro y sencillo.</p>
          </div>
        </div>
        <img
          className="login-hero-person"
          src="/assets/images/login-banking-user.png"
          alt="Usuario usando la aplicacion desde su telefono"
        />
      </section>
      <section className="login-form-wrap">
        <form className="login-card banking-login-card" onSubmit={handleSubmit}>
          <h2>Bienvenido</h2>
          {error && <div className="alert error">{error}</div>}
          <div className="banking-field">
            <label htmlFor="email">Ingresa tu usuario</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="banking-options inline-options">
            <Link to="/register">Crear usuario</Link>
            <label className="remember-option">
              <input type="checkbox" />
              <span>Recordarme</span>
            </label>
          </div>

          <div className="banking-field password-field">
            <label htmlFor="password">Ingresa tu contrasena</label>
            <div className="password-input">
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                minLength={6}
                required
              />
              <button type="button" aria-label="Mostrar contrasena">
                <EyeOff size={18} />
              </button>
            </div>
          </div>

          <button className="primary-action banking-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "ENTRANDO..." : "CONTINUAR"}
          </button>

          <div className="client-cta">
            <span>No tienes cuenta?</span>
            <Link to="/register">Registrate aqui.</Link>
          </div>
        </form>
      </section>
    </main>
  );
}
