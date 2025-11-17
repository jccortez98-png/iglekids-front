import Link from "next/link";

export default function Sidebar() {

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };


  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="/assets/logo.png" alt="logo" />
        <div>
          <strong>IgleKids</strong>
          <small>System Manager</small>
        </div>
      </div>

      <nav>
        <div className="section">APPLICATION</div>

        <Link href="/noticias" className="nav-item">
          Noticias
        </Link>

        <div className="section">MÓDULOS</div>

        <Link href="/coordinator" className="nav-item">
          Coordinador de Seguridad
        </Link>

        <Link href="/maestro/aula-1" className="nav-item">
          Maestro
        </Link>

        <Link href="/schedule" className="nav-item">
          Horario Aula
        </Link>

        <Link href="/parents" className="nav-item">
          Padres
        </Link>
        <div className="logout-btn">
          <button onClick={logout} className="nav-item danger">
            🔌 Cerrar sesión
          </button>
        </div>

      </nav>
    </aside>
  );
}
