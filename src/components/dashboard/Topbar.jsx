import React from "react";
import { FaBell, FaUserCircle, FaSearch, FaBars } from "react-icons/fa";

export default function Topbar({ onToggleSidebar }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
      <div className="container-fluid">
        
        {/* Botón menú móvil */}
        <button
          className="btn btn-outline-secondary d-lg-none me-2 mobile-toggle-btn"
          onClick={onToggleSidebar}
          aria-label="Abrir menú"
        >
          <FaBars />
        </button>

        {/* Barra de búsqueda */}
        <form className="d-none d-md-flex w-50">
          <div className="input-group">
            <input className="form-control" type="search" placeholder="Buscar..." />
            <span className="input-group-text"><FaSearch /></span>
          </div>
        </form>

        <ul className="navbar-nav ms-auto d-flex align-items-center gap-3">

          <li className="nav-item">
            <FaBell size={20} />
          </li>

          <li className="nav-item d-flex align-items-center">
            <FaUserCircle size={30} className="me-2" />
            <span>Admin</span>
          </li>

        </ul>
      </div>
    </nav>
  );
}
