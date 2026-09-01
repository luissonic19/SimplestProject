import type { ReactNode } from "react";
import { LogOut, User } from "lucide-react";

import { useAuth } from "../hooks/useAuth";

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p>Simplest Project</p>
          <h1>Gestor de tareas</h1>
        </div>
        <div className="session">
          <span className="avatar">
            <User size={16} />
          </span>
          <div>
            <strong>{user?.name}</strong>
            <small>{user?.email}</small>
          </div>
          <button className="icon-button" type="button" onClick={logout} aria-label="Cerrar sesion">
            <LogOut size={18} />
          </button>
        </div>
      </header>
      {children}
    </div>
  );
}
