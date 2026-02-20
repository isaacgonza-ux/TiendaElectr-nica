import React from "react";
import { FaUserCog, FaList, FaBox, FaChartBar, FaUser, FaStore, FaDesktop, FaShoppingCart } from "react-icons/fa";
import { FiCamera, FiHeadphones } from "react-icons/fi";
import { Link } from "react-router-dom";

const items = [
    {icon: <FaChartBar/>, title: "Dashboard", desc: "Ver estadísticas y actividad general", path: "/dashboard"},
    {icon: <FaShoppingCart/>, title: "Órdenes", desc: "Lista de pedidos y su estado", path: "/panel-orders"},
    {icon: <FaDesktop />, title: "Productos", desc: "Gestión de productos del catálogo", path: "/panel-products"},
    {icon: <FaUser />, title: "Usuarios", desc: "Administrar cuentas y permisos", path: "/panel-users"},
    {icon: <FaUserCog />, title: "Perfil", desc: "Configura tu información personal", path: "/panel-profile"},
    {icon: <FaStore />, title: "Tienda", desc: "Opciones de tu tienda online", path: "/panel-config"},
    {icon: <FaBox />, title: "Categorías", desc: "Organiza productos por tipo", path: "/panel-categories"},
    {icon: <FaStore />, title: "Reportes", desc: "Genera informes del sistema", path: "/panel-reportes"}
];



export default function QuickActions() {
    return (
        <div className="row g-3 mt-4">
            {items.map((item, i) => (
                <div className="col-md-4" key={i}>
                    <Link to={item.path} style={{textDecoration:"none"}}>
                    <div className="card quick-card">
                        <div className="icon">{item.icon}</div>
                        <h5>{item.title}</h5>
                        <p className="quick-desc">{item.desc}</p>
                    </div>
                    </Link>
                </div>
            ))}
        </div>
    );
}