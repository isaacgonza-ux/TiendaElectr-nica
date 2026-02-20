import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import { FaClipboardList, FaSearch, FaFileCsv, FaFileExport, FaPrint, FaChartLine } from "react-icons/fa";
import '../../style/OrdersPanel.css';

const STORAGE_KEY = "orders_v1";

const sampleOrders = [
  {
    id: 1001,
    customer: "Juan Pérez",
    email: "juan@example.com",
    date: "2025-12-01",
    total: 129990,
    status: "Pendiente",
    payment: { method: "Tarjeta", transactionId: "TXN001" },
    shipping: { carrier: "Chilexpress", tracking: "CH123456789" },
    items: [
      { sku: "LAP123", name: "Laptop Gamer Pro", qty: 1, price: 99990 },
      { sku: "MOU456", name: "Mouse Gaming", qty: 1, price: 29999 },
    ],
    notes: "Entregar en horario de oficina"
  },
  {
    id: 1002,
    customer: "María Rojas",
    email: "maria@example.com",
    date: "2025-12-02",
    total: 59990,
    status: "Pagada",
    payment: { method: "Transferencia", transactionId: "TXN002" },
    shipping: { carrier: "Starken", tracking: "ST987654321" },
    items: [
      { sku: "KB999", name: "Teclado Mecánico", qty: 1, price: 59990 },
    ],
    notes: ""
  },
  {
    id: 1003,
    customer: "Pedro Díaz",
    email: "pedro@example.com",
    date: "2025-12-03",
    total: 34990,
    status: "Enviado",
    payment: { method: "Tarjeta", transactionId: "TXN003" },
    shipping: { carrier: "DHL", tracking: "DH555555" },
    items: [
      { sku: "CAM101", name: "Webcam 1080p", qty: 1, price: 34990 },
    ],
    notes: "Dejar en conserjería si no hay nadie"
  }
];

const STATUSES = ["Pendiente", "Pagada", "En preparación", "Enviado", "Entregada", "Cancelada"];

export default function PanelOrders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [sortBy, setSortBy] = useState({ field: "date", dir: "desc" });
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(6);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Cargar de localStorage
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setOrders(JSON.parse(raw));
      } catch {
        setOrders(sampleOrders);
      }
    } else {
      setOrders(sampleOrders);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  // Filtrar + buscar + ordenar
  const filtered = useMemo(() => {
    let list = orders.slice();

    if (statusFilter !== "Todos") {
      list = list.filter(o => o.status === statusFilter);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(o =>
        String(o.id).includes(q) ||
        (o.customer && o.customer.toLowerCase().includes(q)) ||
        (o.email && o.email.toLowerCase().includes(q)) ||
        (o.shipping && o.shipping.tracking && o.shipping.tracking.toLowerCase().includes(q))
      );
    }

    list.sort((a, b) => {
      const f = sortBy.field;
      let va = a[f], vb = b[f];
      if (f === "date") {
        va = new Date(a.date).getTime();
        vb = new Date(b.date).getTime();
      }
      if (va < vb) return sortBy.dir === "asc" ? -1 : 1;
      if (va > vb) return sortBy.dir === "asc" ? 1 : -1;
      return 0;
    });

    return list;
  }, [orders, statusFilter, search, sortBy]);

  // Paginación
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  useEffect(() => { if (page > totalPages) setPage(totalPages); }, [totalPages, page]);

  const pageData = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page, perPage]);

  // Acciones
  const changeStatus = (id, newStatus) => {
    setOrders(list => list.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const viewOrder = (order) => {
    setSelectedOrder(order);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setSelectedOrder(null);
  };

  const deleteOrder = (id) => {
    if (!window.confirm("¿Eliminar orden?")) return;
    setOrders(list => list.filter(o => o.id !== id));
  };

  const exportCSV = () => {
    const rows = [
      ["id","customer","email","date","status","total","payment_method","tracking"]
    ];
    orders.forEach(o => rows.push([o.id, o.customer, o.email, o.date, o.status, o.total, o.payment?.method || "", o.shipping?.tracking || ""]));
    const csv = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ordenes_export_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(orders, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ordenes_export_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const printOrder = (order) => {
    const html = `
      <html><head><title>Orden ${order.id}</title>
      <style>body{font-family:sans-serif;padding:20px;} table{width:100%;border-collapse:collapse;} td,th{border:1px solid #ddd;padding:8px;} </style>
      </head><body>
      <h2>Orden ${order.id}</h2>
      <p><strong>Cliente:</strong> ${order.customer} — ${order.email}</p>
      <p><strong>Fecha:</strong> ${order.date}</p>
      <p><strong>Estado:</strong> ${order.status}</p>
      <h3>Productos</h3>
      <table><thead><tr><th>SKU</th><th>Nombre</th><th>Cantidad</th><th>Precio</th><th>Subtotal</th></tr></thead>
      <tbody>
      ${order.items.map(it => `<tr>
        <td>${it.sku}</td><td>${it.name}</td><td>${it.qty}</td><td>${it.price.toLocaleString()}</td><td>${(it.qty*it.price).toLocaleString()}</td>
      </tr>`).join("")}
      </tbody></table>
      <h3>Total: $${order.total.toLocaleString()}</h3>
      </body></html>
    `;
    const w = window.open("", "_blank");
    if (!w) return alert("Bloqueador de ventanas impide abrir la impresión.");
    w.document.write(html);
    w.document.close();
    w.focus();
    w.print();
  };

  const resetToSample = () => {
    if (!window.confirm("¿Restablecer órdenes de ejemplo?")) return;
    setOrders(sampleOrders);
  };

  const toggleSort = (field) => {
    setSortBy(s => s.field === field ? { field, dir: s.dir === "asc" ? "desc" : "asc" } : { field, dir: "asc" });
  };

  // Estadísticas rápidas (minimalistas)
  const quickStats = useMemo(() => {
    return {
      total: orders.length,
      pending: orders.filter(o => o.status === "Pendiente").length,
      shipped: orders.filter(o => o.status === "Enviado").length
    };
  }, [orders]);

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="main-content">
        {/* TOPBAR */}
        <div className="topbar d-flex align-items-center justify-content-between">
          <div>
            <h4 className="m-0"><FaClipboardList /> Gestión de Órdenes</h4>
            <small className="text-muted">
              {quickStats.total} órdenes totales • {quickStats.pending} pendientes • {quickStats.shipped} enviadas
            </small>
          </div>

          <div className="d-flex gap-2 align-items-center">
            <a href="/panel-reportes" className="btn btn-outline-primary btn-sm" style={{textDecoration: 'none'}}>
              <FaChartLine /> Ver Reportes
            </a>
          </div>
        </div>

        <div className="dashboard-container mt-3">
          {/* CONTROLES Y FILTROS */}
          <div className="card shadow-sm mb-3">
            <div className="card-body">
              <div className="row g-3 align-items-center">
                <div className="col-md-5">
                  <div className="input-group">
                    <span className="input-group-text"><FaSearch/></span>
                    <input 
                      className="form-control" 
                      placeholder="Buscar por ID, cliente, email o tracking..." 
                      value={search} 
                      onChange={e => setSearch(e.target.value)} 
                    />
                  </div>
                </div>

                <div className="col-md-3">
                  <select 
                    className="form-select" 
                    value={statusFilter} 
                    onChange={e => setStatusFilter(e.target.value)}
                  >
                    <option>Todos</option>
                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>

                <div className="col-md-4 text-end">
                  <button className="btn btn-outline-secondary btn-sm me-2" onClick={exportCSV}>
                    <FaFileCsv/> CSV
                  </button>
                  <button className="btn btn-outline-secondary btn-sm me-2" onClick={exportJSON}>
                    <FaFileExport/> JSON
                  </button>
                  <button className="btn btn-outline-danger btn-sm" onClick={resetToSample}>
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* TABLA */}
          <div className="card shadow-sm mb-4">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table mb-0">
                  <thead className="table-light">
                    <tr>
                      <th style={{cursor:"pointer"}} onClick={() => toggleSort("id")}>
                        ID {sortBy.field==="id"?(sortBy.dir==="asc"?"↑":"↓"):null}
                      </th>
                      <th style={{cursor:"pointer"}} onClick={() => toggleSort("customer")}>
                        Cliente {sortBy.field==="customer"?(sortBy.dir==="asc"?"↑":"↓"):null}
                      </th>
                      <th style={{cursor:"pointer"}} onClick={() => toggleSort("date")}>
                        Fecha {sortBy.field==="date"?(sortBy.dir==="asc"?"↑":"↓"):null}
                      </th>
                      <th style={{cursor:"pointer"}} onClick={() => toggleSort("total")}>
                        Total {sortBy.field==="total"?(sortBy.dir==="asc"?"↑":"↓"):null}
                      </th>
                      <th>Estado</th>
                      <th>Tracking</th>
                      <th className="text-end">Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {pageData.map(o => (
                      <tr key={o.id}>
                        <td><strong>#{o.id}</strong></td>
                        <td>
                          <div>{o.customer}</div>
                          <small className="text-muted">{o.email}</small>
                        </td>
                        <td>{o.date}</td>
                        <td><strong>${Number(o.total).toLocaleString()}</strong></td>
                        <td>
                          <select 
                            className="form-select form-select-sm" 
                            value={o.status} 
                            onChange={(e)=>changeStatus(o.id, e.target.value)}
                            style={{minWidth: 140}}
                          >
                            <option value={o.status} disabled>{o.status}</option>
                            {STATUSES.filter(s=>s!==o.status).map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                        <td>
                          <small className="text-muted">{o.shipping?.tracking || "-"}</small>
                        </td>

                        <td className="text-end">
                          <div className="d-flex justify-content-end gap-2">
                            <button 
                              className="btn btn-sm btn-outline-primary" 
                              onClick={()=>viewOrder(o)}
                              title="Ver detalle"
                            >
                              Ver
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-secondary" 
                              onClick={()=>printOrder(o)}
                              title="Imprimir"
                            >
                              <FaPrint/>
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-danger" 
                              onClick={()=>deleteOrder(o.id)}
                              title="Eliminar"
                            >
                              ×
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {pageData.length === 0 && (
                      <tr>
                        <td colSpan="7" className="text-center p-4 text-muted">
                          No hay órdenes que coincidan con los filtros
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Paginación */}
            <div className="card-footer d-flex justify-content-between align-items-center">
              <div>
                <small className="text-muted">Mostrando {pageData.length} de {filtered.length} órdenes</small>
                <select 
                  className="form-select form-select-sm d-inline-block ms-2" 
                  style={{width:80}} 
                  value={perPage} 
                  onChange={e => { setPerPage(Number(e.target.value)); setPage(1); }}
                >
                  <option value={6}>6</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>

              <div className="d-flex gap-2 align-items-center">
                <button 
                  className="btn btn-sm btn-outline-secondary" 
                  disabled={page<=1} 
                  onClick={()=>setPage(p=>Math.max(1,p-1))}
                >
                  ← Anterior
                </button>
                <span className="mx-2">
                  Página <strong>{page}</strong> de <strong>{totalPages}</strong>
                </span>
                <button 
                  className="btn btn-sm btn-outline-secondary" 
                  disabled={page>=totalPages} 
                  onClick={()=>setPage(p=>Math.min(totalPages,p+1))}
                >
                  Siguiente →
                </button>
              </div>
            </div>
          </div>

          {/* DRAWER / PANEL DETALLE */}
          <div className={`order-drawer ${drawerOpen ? "open" : ""}`}>
            <div className="order-drawer-header d-flex justify-content-between align-items-center">
              <h5 className="m-0">Detalle de Orden</h5>
              <div className="d-flex gap-2">
                {selectedOrder && (
                  <button 
                    className="btn btn-sm btn-outline-primary" 
                    onClick={()=>printOrder(selectedOrder)}
                  >
                    <FaPrint/> Imprimir
                  </button>
                )}
                <button className="btn btn-sm btn-outline-secondary" onClick={closeDrawer}>
                  Cerrar
                </button>
              </div>
            </div>

            <div className="order-drawer-body p-3">
              {!selectedOrder ? (
                <div className="text-muted text-center py-5">
                  <FaClipboardList size={48} className="mb-3 opacity-25" />
                  <p>Selecciona una orden para ver el detalle</p>
                </div>
              ) : (
                <>
                  <div className="mb-4 pb-3 border-bottom">
                    <h6 className="mb-1">Orden #{selectedOrder.id}</h6>
                    <p className="text-muted mb-2">
                      {selectedOrder.customer} • {selectedOrder.email}
                    </p>
                    <small className="text-muted">Fecha: {selectedOrder.date}</small>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold">Estado de la orden:</label>
                    <select 
                      className="form-select" 
                      value={selectedOrder.status} 
                      onChange={(e)=>{ 
                        changeStatus(selectedOrder.id, e.target.value); 
                        setSelectedOrder({...selectedOrder, status: e.target.value}); 
                      }}
                    >
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <h6 className="fw-bold mb-3">Productos</h6>
                  <table className="table table-sm mb-4">
                    <thead className="table-light">
                      <tr>
                        <th>SKU</th>
                        <th>Producto</th>
                        <th className="text-center">Cant.</th>
                        <th className="text-end">Precio</th>
                        <th className="text-end">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedOrder.items.map(it => (
                        <tr key={it.sku}>
                          <td><small className="text-muted">{it.sku}</small></td>
                          <td>{it.name}</td>
                          <td className="text-center">{it.qty}</td>
                          <td className="text-end">${it.price.toLocaleString()}</td>
                          <td className="text-end">
                            <strong>${(it.qty*it.price).toLocaleString()}</strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="table-light">
                      <tr>
                        <td colSpan="4" className="text-end fw-bold">Total:</td>
                        <td className="text-end fw-bold">
                          ${selectedOrder.total.toLocaleString()}
                        </td>
                      </tr>
                    </tfoot>
                  </table>

                  <h6 className="fw-bold mb-2">Información de Pago</h6>
                  <div className="mb-4 p-3 bg-light rounded">
                    <div className="row">
                      <div className="col-6">
                        <small className="text-muted d-block">Método</small>
                        <strong>{selectedOrder.payment?.method}</strong>
                      </div>
                      <div className="col-6">
                        <small className="text-muted d-block">ID Transacción</small>
                        <strong>{selectedOrder.payment?.transactionId}</strong>
                      </div>
                    </div>
                  </div>

                  <h6 className="fw-bold mb-2">Información de Envío</h6>
                  <div className="mb-4 p-3 bg-light rounded">
                    <div className="row">
                      <div className="col-6">
                        <small className="text-muted d-block">Transportista</small>
                        <strong>{selectedOrder.shipping?.carrier}</strong>
                      </div>
                      <div className="col-6">
                        <small className="text-muted d-block">Tracking</small>
                        <strong>{selectedOrder.shipping?.tracking}</strong>
                      </div>
                    </div>
                  </div>

                  {selectedOrder.notes && (
                    <>
                      <h6 className="fw-bold mb-2">Notas</h6>
                      <div className="p-3 bg-light rounded">
                        <p className="mb-0">{selectedOrder.notes}</p>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}