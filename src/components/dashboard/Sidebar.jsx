import React, { useState } from "react";
import { FaHome, FaShoppingCart, FaUsers, FaBox, FaSignOutAlt, FaStore, FaDatabase, FaProductHunt, FaArrowAltCircleUp, FaDesktop } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
    const navigate = useNavigate();
    const [localOpen, setLocalOpen] = useState(false);

    // Si el componente es controlado por props, usar isOpen; si no, usar estado local
    const controlled = typeof isOpen === 'boolean';
    const open = controlled ? isOpen : localOpen;

    const logout = () => {
  localStorage.removeItem("auth_user");
  navigate("/register");
};


    const baseClass = "sidebar d-flex flex-column";

    const handleClose = () => {
        if (onClose) onClose();
        if (!controlled) setLocalOpen(false);
    };

    return(
        <>
        {/* Botón hamburguesa global (visible en móvil) - solo si no es controlado */}
        {!controlled && (
        <button
            className="global-hamburger"
            aria-label="Abrir menú"
            onClick={() => { setLocalOpen(true); }}
        >
            ☰
        </button>
        )}

        <div className={baseClass + (open ? " open" : "")}>
            <h3 className="px-3 py-3">TECNO</h3>

            <nav className="flex-grow-1">
                <ul className="menu">
                      <li>
                        <Link to="/dashboard" onClick={()=> { handleClose(); }}>
                            <FaHome /> Dashboard
                        </Link>
                    </li>

                    <li>
                        <Link to="/panel-products" onClick={()=> { handleClose(); }}>
                            <FaDesktop /> Productos
                        </Link>
                    </li>

                    <li>
                        <Link to="/panel-orders" onClick={()=> { handleClose(); }}>
                            <FaShoppingCart /> Órdenes
                        </Link>
                    </li>

                    <li>
                        <Link to="/panel-users" onClick={()=> { handleClose(); }}>
                            <FaUsers /> Usuarios
                        </Link>
                    </li>

                    <li>
                        <Link to="/panel-categories" onClick={()=> { handleClose(); }}>
                            <FaBox /> Categorías
                        </Link>
                    </li>

                    <li>
                        <Link to="/panel-reportes" onClick={()=> { handleClose(); }}>
                            <FaArrowAltCircleUp /> Reportes
                        </Link>
                    </li>

                </ul>
            </nav>

            <div className="sidebar-footer">
                <button className="btn btn-secondary w-100 mb-2"
                    onClick={()=> { navigate('/'); handleClose(); }}>
                        <FaStore/>Tienda</button>

                <button className="btn btn-danger w-100 "
                    onClick={()=> { logout(); handleClose(); }}>
                        <FaSignOutAlt/>Cerrar Sesión</button>
            </div>
        </div>
        </>
    );
}