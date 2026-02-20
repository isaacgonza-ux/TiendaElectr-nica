import { useState } from "react";
import { FaStore, FaSave, FaTruck, FaCreditCard, FaCog } from "react-icons/fa";
import Sidebar from "./Sidebar";


export default function ConfigPanel() {

  /* =========================
     ESTADO GLOBAL DE CONFIG
     ========================= */
  const [config, setConfig] = useState({
    storeName: "Mi Tienda",
    email: "contacto@mitienda.cl",
    phone: "+56 9 1234 5678",
    address: "Santiago, Chile",

    allowCancel: true,
    cancelTime: 24,

    paymentTransfer: true,
    paymentCard: true,

    shippingEnabled: true,
    shippingCost: 3990,
    freeShippingFrom: 50000,

    primaryColor: "#1d4ef0"
  });

  /* =========================
     MANEJADOR DE CAMBIOS
     ========================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setConfig({
      ...config,
      [name]: type === "checkbox" ? checked : value
    });
  };

  /* =========================
     GUARDAR CONFIG (API)
     ========================= */
  const saveConfig = () => {
    console.log("Configuración guardada:", config);
    alert("Configuración guardada correctamente");
    // 👉 Aquí luego llamas a tu backend
  };

  return (
  <div className="d-flex">
    {/* ===== SIDEBAR (igual que en los otros paneles) ===== */}
    <Sidebar />

    {/* ===== CONTENIDO PRINCIPAL ===== */}
    <div className="main-content">

      {/* ===== TOPBAR (igual al dashboard) ===== */}
      <div className="topbar d-flex align-items-center">
        <FaCog className="me-2" />
        <h4 className="m-0">Configuración de la Tienda</h4>
      </div>

      {/* ===== CONTENEDOR ===== */}
      <div className="dashboard-container p-4">

        {/* =========================
           INFORMACIÓN GENERAL
        ========================= */}
        <div className="card mb-4">
          <div className="card-header fw-bold">
            <FaStore className="me-2" />
            Información General
          </div>

          <div className="card-body row g-3">
            <div className="col-md-6">
              <label className="form-label">Nombre de la tienda</label>
              <input
                className="form-control"
                name="storeName"
                value={config.storeName}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                name="email"
                value={config.email}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Teléfono</label>
              <input
                className="form-control"
                name="phone"
                value={config.phone}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Dirección</label>
              <input
                className="form-control"
                name="address"
                value={config.address}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* =========================
           CONFIGURACIÓN DE ÓRDENES
        ========================= */}
        <div className="card mb-4">
          <div className="card-header fw-bold">⚙️ Órdenes</div>

          <div className="card-body">
            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                name="allowCancel"
                checked={config.allowCancel}
                onChange={handleChange}
              />
              <label className="form-check-label">
                Permitir cancelación de órdenes
              </label>
            </div>

            <label className="form-label">
              Tiempo máximo para cancelar (horas)
            </label>
            <input
              type="number"
              className="form-control"
              name="cancelTime"
              value={config.cancelTime}
              onChange={handleChange}
              disabled={!config.allowCancel}
            />
          </div>
        </div>

        {/* =========================
           PAGOS
        ========================= */}
        <div className="card mb-4">
          <div className="card-header fw-bold">
            <FaCreditCard className="me-2" />
            Pagos
          </div>

          <div className="card-body">
            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                name="paymentTransfer"
                checked={config.paymentTransfer}
                onChange={handleChange}
              />
              <label className="form-check-label">
                Transferencia bancaria
              </label>
            </div>

            <div className="form-check mt-2">
              <input
                type="checkbox"
                className="form-check-input"
                name="paymentCard"
                checked={config.paymentCard}
                onChange={handleChange}
              />
              <label className="form-check-label">
                Pago con tarjeta
              </label>
            </div>
          </div>
        </div>

        {/* =========================
           ENVÍOS
        ========================= */}
        <div className="card mb-4">
          <div className="card-header fw-bold">
            <FaTruck className="me-2" />
            Envíos
          </div>

          <div className="card-body row g-3">
            <div className="col-md-4">
              <label className="form-label">Costo de envío</label>
              <input
                type="number"
                className="form-control"
                name="shippingCost"
                value={config.shippingCost}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Envío gratis desde</label>
              <input
                type="number"
                className="form-control"
                name="freeShippingFrom"
                value={config.freeShippingFrom}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* =========================
           APARIENCIA
        ========================= */}
        <div className="card mb-4">
          <div className="card-header fw-bold">🎨 Apariencia</div>

          <div className="card-body">
            <label className="form-label">Color principal</label>
            <input
              type="color"
              name="primaryColor"
              value={config.primaryColor}
              onChange={handleChange}
              className="form-control form-control-color"
            />
          </div>
        </div>

        {/* ===== BOTÓN GUARDAR ===== */}
        <div className="text-end">
          <button className="btn btn-primary px-4" onClick={saveConfig}>
            <FaSave className="me-2" />
            Guardar configuración
          </button>
        </div>

      </div>
    </div>
  </div>
);
};