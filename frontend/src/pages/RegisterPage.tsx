import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { EyeOff } from "lucide-react";

import { useAuth } from "../hooks/useAuth";

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message ?? "No se pudo crear la cuenta";
  }

  return "No se pudo crear la cuenta";
}

export function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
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
      await register({ name, email, password });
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
            <h1>Organiza el trabajo diario desde una cuenta segura.</h1>
            <p>Registra tu usuario para acceder al CRUD protegido y mantener tus tareas privadas.</p>
          </div>
        </div>
        <img
          className="login-hero-person"
          src="/assets/images/login-banking-user.png"
          alt="Usuario usando la aplicacion desde su telefono"
        />
      </section>
      <section className="login-form-wrap">
        <form className="login-card banking-login-card register-card" onSubmit={handleSubmit}>
          <h2>Crear cuenta</h2>
          {error && <div className="alert error">{error}</div>}
          <div className="banking-field">
            <label htmlFor="name">Nombre</label>
            <input
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
            />
          </div>
          <div className="banking-field">
            <label htmlFor="email">Correo electronico</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>
          <div className="banking-field password-field">
            <label htmlFor="password">Contrasena</label>
            <div className="password-input">
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />
              <button type="button" aria-label="Mostrar contrasena">
                <EyeOff size={18} />
              </button>
            </div>
          </div>

          <button className="primary-action banking-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "CREANDO..." : "CONTINUAR"}
          </button>

          <div className="client-cta">
            <span>Ya tienes cuenta?</span>
            <Link to="/login">Inicia sesion.</Link>
          </div>
        </form>
      </section>
    </main>
  );
}
