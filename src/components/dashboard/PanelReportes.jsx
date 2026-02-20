import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import { FaChartLine, FaCalendarAlt, FaDownload } from "react-icons/fa";
import "../../style/Dashboard.css";

export default function PanelReportes() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [dateFilter, setDateFilter] = useState("30"); // últimos 30 días por defecto

  // Cargar datos de localStorage
  useEffect(() => {
    const ordersData = localStorage.getItem("orders_v1");
    const productsData = localStorage.getItem("productos");
    const usersData = localStorage.getItem("usuarios_tecnologia_page");

    setOrders(ordersData ? JSON.parse(ordersData) : []);
    setProducts(productsData ? JSON.parse(productsData) : []);
    setUsers(usersData ? JSON.parse(usersData) : []);
  }, []);

  // Filtrar órdenes por fecha
  const filteredOrders = useMemo(() => {
    if (dateFilter === "all") return orders;
    
    const days = parseInt(dateFilter);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return orders.filter(o => {
      const orderDate = new Date(o.date);
      return orderDate >= cutoffDate;
    });
  }, [orders, dateFilter]);

  // Estadísticas generales
  const stats = useMemo(() => {
    const totalOrders = filteredOrders.length;
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const completedOrders = filteredOrders.filter(o => o.status === "Entregada").length;
    const pendingOrders = filteredOrders.filter(o => o.status === "Pendiente").length;
    const canceledOrders = filteredOrders.filter(o => o.status === "Cancelada").length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    return {
      totalOrders,
      totalRevenue,
      completedOrders,
      pendingOrders,
      canceledOrders,
      avgOrderValue
    };
  }, [filteredOrders]);

  // Órdenes por estado
  const ordersByStatus = useMemo(() => {
    const statuses = ["Pendiente", "Pagada", "En preparación", "Enviado", "Entregada", "Cancelada"];
    return statuses.map(status => ({
      status,
      count: filteredOrders.filter(o => o.status === status).length,
      color: {
        "Pendiente": "#ffc107",
        "Pagada": "#28a745",
        "En preparación": "#17a2b8",
        "Enviado": "#6f42c1",
        "Entregada": "#20c997",
        "Cancelada": "#dc3545"
      }[status]
    }));
  }, [filteredOrders]);

  // Productos más vendidos
  const topProducts = useMemo(() => {
    const productSales = {};
    
    filteredOrders.forEach(order => {
      if (order.items) {
        order.items.forEach(item => {
          if (productSales[item.name]) {
            productSales[item.name].qty += item.qty;
            productSales[item.name].revenue += item.qty * item.price;
          } else {
            productSales[item.name] = {
              name: item.name,
              qty: item.qty,
              revenue: item.qty * item.price
            };
          }
        });
      }
    });

    return Object.values(productSales)
      .sort((a, b) => b.qty - a.qty)
      .slice(0, 5);
  }, [filteredOrders]);

  // Métodos de pago
  const paymentMethods = useMemo(() => {
    const methods = {};
    filteredOrders.forEach(o => {
      const method = o.payment?.method || "No especificado";
      methods[method] = (methods[method] || 0) + 1;
    });
    return Object.entries(methods).map(([method, count]) => ({ method, count }));
  }, [filteredOrders]);

  // Ventas por día (últimos 7 días)
  const dailySales = useMemo(() => {
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayOrders = filteredOrders.filter(o => o.date === dateStr);
      const revenue = dayOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
      
      last7Days.push({
        date: dateStr,
        day: date.toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric' }),
        orders: dayOrders.length,
        revenue
      });
    }
    return last7Days;
  }, [filteredOrders]);

  // Exportar reporte CSV
  const exportReport = () => {
    const rows = [
      ["REPORTE DE VENTAS"],
      ["Período", dateFilter === "all" ? "Todo el tiempo" : `Últimos ${dateFilter} días`],
      ["Fecha de generación", new Date().toLocaleString()],
      [""],
      ["RESUMEN GENERAL"],
      ["Total de órdenes", stats.totalOrders],
      ["Ingresos totales", `$${stats.totalRevenue.toLocaleString()}`],
      ["Valor promedio por orden", `$${Math.round(stats.avgOrderValue).toLocaleString()}`],
      ["Órdenes completadas", stats.completedOrders],
      ["Órdenes pendientes", stats.pendingOrders],
      ["Órdenes canceladas", stats.canceledOrders],
      [""],
      ["PRODUCTOS MÁS VENDIDOS"],
      ["Producto", "Cantidad", "Ingresos"],
      ...topProducts.map(p => [p.name, p.qty, `$${p.revenue.toLocaleString()}`])
    ];

    const csv = rows.map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reporte_ventas_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="main-content">
        {/* TOPBAR */}
        <div className="topbar d-flex justify-content-between align-items-center">
          <div>
            <h4 className="m-0"><FaChartLine /> Panel de Reportes</h4>
            <small className="text-muted">Análisis detallado de ventas y rendimiento</small>
          </div>

          <div className="d-flex gap-2 align-items-center">
            <FaCalendarAlt className="text-muted" />
            <select 
              className="form-select" 
              style={{width: 180}}
              value={dateFilter}
              onChange={e => setDateFilter(e.target.value)}
            >
              <option value="7">Últimos 7 días</option>
              <option value="30">Últimos 30 días</option>
              <option value="90">Últimos 3 meses</option>
              <option value="365">Último año</option>
              <option value="all">Todo el tiempo</option>
            </select>
            <button className="btn btn-outline-primary" onClick={exportReport}>
              <FaDownload /> Exportar
            </button>
          </div>
        </div>

        <div className="dashboard-container mt-3">
          {/* TARJETAS DE ESTADÍSTICAS PRINCIPALES */}
          <div className="row g-3 mb-4">
            <div className="col-md-3">
              <div className="card stat-card stat-blue">
                <small className="text-white opacity-75">Total Órdenes</small>
                <h3 className="text-white mb-1">{stats.totalOrders}</h3>
                <small className="text-white opacity-75">
                  {stats.completedOrders} completadas
                </small>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card stat-card stat-green">
                <small className="text-white opacity-75">Ingresos Totales</small>
                <h3 className="text-white mb-1">${stats.totalRevenue.toLocaleString()}</h3>
                <small className="text-white opacity-75">
                  Promedio: ${Math.round(stats.avgOrderValue).toLocaleString()}
                </small>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card stat-card stat-yellow">
                <small className="text-white opacity-75">Órdenes Pendientes</small>
                <h3 className="text-white mb-1">{stats.pendingOrders}</h3>
                <small className="text-white opacity-75">
                  Por procesar
                </small>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card p-3" style={{background: "#dc3545"}}>
                <small className="text-white opacity-75">Órdenes Canceladas</small>
                <h3 className="text-white mb-1">{stats.canceledOrders}</h3>
                <small className="text-white opacity-75">
                  {stats.totalOrders > 0 ? Math.round((stats.canceledOrders / stats.totalOrders) * 100) : 0}% del total
                </small>
              </div>
            </div>
          </div>

          {/* VENTAS POR DÍA */}
          <div className="row g-3 mb-4">
            <div className="col-md-8">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="mb-3">Ventas de los últimos 7 días</h5>
                  
                  {/* Gráfico de barras simple */}
                  <div style={{ height: 200, display: 'flex', alignItems: 'flex-end', gap: 8 }}>
                    {dailySales.map((day, i) => {
                      const maxRevenue = Math.max(...dailySales.map(d => d.revenue), 1);
                      const height = (day.revenue / maxRevenue) * 160;
                      
                      return (
                        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <div 
                            style={{ 
                              width: '100%', 
                              height: `${height}px`, 
                              background: 'linear-gradient(180deg, #007bff 0%, #0056b3 100%)',
                              borderRadius: '4px 4px 0 0',
                              position: 'relative',
                              cursor: 'pointer'
                            }}
                            title={`$${day.revenue.toLocaleString()} - ${day.orders} órdenes`}
                          >
                            {day.orders > 0 && (
                              <span style={{
                                position: 'absolute',
                                top: -20,
                                left: '50%',
                                transform: 'translateX(-50%)',
                                fontSize: 11,
                                fontWeight: 'bold',
                                color: '#007bff'
                              }}>
                                {day.orders}
                              </span>
                            )}
                          </div>
                          <small className="mt-2 text-muted" style={{ fontSize: 11 }}>
                            {day.day}
                          </small>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 pt-3 border-top">
                    <div className="row text-center">
                      <div className="col">
                        <small className="text-muted d-block">Total 7 días</small>
                        <strong>
                          ${dailySales.reduce((s, d) => s + d.revenue, 0).toLocaleString()}
                        </strong>
                      </div>
                      <div className="col">
                        <small className="text-muted d-block">Promedio diario</small>
                        <strong>
                          ${Math.round(dailySales.reduce((s, d) => s + d.revenue, 0) / 7).toLocaleString()}
                        </strong>
                      </div>
                      <div className="col">
                        <small className="text-muted d-block">Órdenes totales</small>
                        <strong>
                          {dailySales.reduce((s, d) => s + d.orders, 0)}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ÓRDENES POR ESTADO */}
            <div className="col-md-4">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="mb-3">Órdenes por Estado</h5>
                  
                  <ul className="list-unstyled">
                    {ordersByStatus.map(item => (
                      <li key={item.status} className="mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="d-flex align-items-center gap-2">
                            <span 
                              style={{
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                background: item.color,
                                display: 'inline-block'
                              }}
                            />
                            {item.status}
                          </span>
                          <strong>{item.count}</strong>
                        </div>
                        <div className="progress" style={{ height: 6 }}>
                          <div 
                            className="progress-bar" 
                            style={{ 
                              width: `${stats.totalOrders > 0 ? (item.count / stats.totalOrders) * 100 : 0}%`,
                              background: item.color
                            }}
                          />
                        </div>
                        <small className="text-muted">
                          {stats.totalOrders > 0 ? Math.round((item.count / stats.totalOrders) * 100) : 0}%
                        </small>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* PRODUCTOS MÁS VENDIDOS Y MÉTODOS DE PAGO */}
          <div className="row g-3">
            <div className="col-md-7">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="mb-3">Top 5 Productos Más Vendidos</h5>
                  
                  {topProducts.length > 0 ? (
                    <table className="table table-hover mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>#</th>
                          <th>Producto</th>
                          <th className="text-center">Cantidad</th>
                          <th className="text-end">Ingresos</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topProducts.map((product, index) => (
                          <tr key={index}>
                            <td>
                              <span className="badge bg-primary">{index + 1}</span>
                            </td>
                            <td>{product.name}</td>
                            <td className="text-center">
                              <strong>{product.qty}</strong>
                            </td>
                            <td className="text-end">
                              <strong>${product.revenue.toLocaleString()}</strong>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p className="text-muted text-center py-4">
                      No hay datos de productos en este período
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="col-md-5">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="mb-3">Métodos de Pago</h5>
                  
                  {paymentMethods.length > 0 ? (
                    <>
                      <div className="mb-3">
                        {paymentMethods.map((method, i) => {
                          const percentage = (method.count / stats.totalOrders) * 100;
                          return (
                            <div key={i} className="mb-3">
                              <div className="d-flex justify-content-between mb-1">
                                <span>{method.method}</span>
                                <strong>{method.count} ({Math.round(percentage)}%)</strong>
                              </div>
                              <div className="progress" style={{ height: 8 }}>
                                <div 
                                  className="progress-bar bg-success" 
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-4 pt-3 border-top">
                        <div className="row text-center">
                          <div className="col-6">
                            <small className="text-muted d-block">Total Productos</small>
                            <h4 className="mb-0 text-primary">{products.length}</h4>
                          </div>
                          <div className="col-6">
                            <small className="text-muted d-block">Total Usuarios</small>
                            <h4 className="mb-0 text-success">{users.length}</h4>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <p className="text-muted text-center py-4">
                      No hay datos de pagos en este período
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}