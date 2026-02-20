import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { FaUsers } from "react-icons/fa";

const STORAGE_KEY = "usuarios_tecnologia_page";

const sampleUsers = [
  { id: 1, nombre: "Juan Pérez", email: "juan@example.com", password: "1234", rol: "Cliente" },
  { id: 2, nombre: "Admin Tienda", email: "admin@tiendagamer.com", password: "admin123", rol: "Administrador" },
];

export default function PanelUsers() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ nombre: "", email: "", password: "", rol: "" });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ nombre: "", email: "", password: "", rol: "" });

  // Cargar desde LocalStorage
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setUsers(JSON.parse(raw));
      } catch {
        setUsers(sampleUsers);
      }
    } else {
      setUsers(sampleUsers);
    }
  }, []);

  // Guardar en LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  const handleListAll = () => {
    setUsers(sampleUsers);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleUsers));
  };

  // Formulario agregar
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.email.trim() || !form.password.trim()) {
      return alert("Nombre, email y contraseña son obligatorios.");
    }

    const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const newUser = { id: nextId, ...form };
    setUsers((u) => [newUser, ...u]);

    setForm({ nombre: "", email: "", password: "", rol: "" });
  };

  // Editar usuario
  const startEdit = (user) => {
    setEditingId(user.id);
    setEditForm({
      nombre: user.nombre,
      email: user.email,
      password: user.password,
      rol: user.rol,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ nombre: "", email: "", password: "", rol: "" });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((s) => ({ ...s, [name]: value }));
  };

  const saveEdit = (e) => {
    e.preventDefault();
    setUsers((list) =>
      list.map((u) =>
        u.id === editingId ? { ...u, ...editForm } : u
      )
    );
    cancelEdit();
  };

  // Eliminar
  const handleDelete = (id) => {
    if (!window.confirm("¿Eliminar usuario?")) return;
    setUsers((list) => list.filter((u) => u.id !== id));
  };

  // Vaciar todo
  const handleClearAll = () => {
    if (!window.confirm("¿Vaciar todos los usuarios?")) return;
    setUsers([]);
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="main-content">
        <div className="topbar">
          <h4 className="m-0"><FaUsers/> Gestión de Usuarios</h4> 
        </div>

        <div className="dashboard-container">
          <h2 className="mb-3 fw-bold text-dark">Gestión de Usuarios</h2>
          <p className="text-muted">Administra los usuarios registrados en tu tienda.</p>

          {/* FORMULARIO */}
          <div className="card p-4 shadow-sm border-0 mb-4">
            <h5 className="mb-3">Agregar Usuario</h5>

            <form onSubmit={handleAdd} className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Nombre</label>
                <input
                  name="nombre"
                  className="form-control"
                  value={form.nombre}
                  onChange={handleFormChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Email</label>
                <input
                  name="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleFormChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Contraseña</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  value={form.password}
                  onChange={handleFormChange}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Rol</label>
                <select
                  name="rol"
                  className="form-select"
                  value={form.rol}
                  onChange={handleFormChange}
                >
                  <option value="">Seleccione</option>
                  <option value="Cliente">Cliente</option>
                  <option value="Administrador">Administrador</option>
                </select>
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button className="btn btn-primary w-100">Añadir</button>
              </div>
            </form>
          </div>

          {/* TABLA */}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
              <span className="fw-bold">Lista de Usuarios</span>

              <div className="d-flex gap-2">
                <button className="btn btn-outline-light btn-sm" onClick={handleClearAll}>Vaciar Todo</button>
                <button className="btn btn-outline-light btn-sm" onClick={handleListAll}>Listar Usuarios</button>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Contraseña</th>
                    <th>Rol</th>
                    <th className="text-end">Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.id}</td>

                      {editingId === u.id ? (
                        <>
                          <td>
                            <input
                              name="nombre"
                              className="form-control"
                              value={editForm.nombre}
                              onChange={handleEditChange}
                            />
                          </td>

                          <td>
                            <input
                              name="email"
                              className="form-control"
                              value={editForm.email}
                              onChange={handleEditChange}
                            />
                          </td>

                          <td>
                            <input
                              name="password"
                              className="form-control"
                              value={editForm.password}
                              onChange={handleEditChange}
                            />
                          </td>

                          <td>
                            <select
                              name="rol"
                              className="form-select"
                              value={editForm.rol}
                              onChange={handleEditChange}
                            >
                              <option>Cliente</option>
                              <option>Administrador</option>
                            </select>
                          </td>

                          <td className="text-end">
                            <button className="btn btn-success btn-sm me-2" onClick={saveEdit}>Guardar</button>
                            <button className="btn btn-secondary btn-sm" onClick={cancelEdit}>Cancelar</button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{u.nombre}</td>
                          <td>{u.email}</td>
                          <td>{"*".repeat(u.password.length)}</td>
                          <td><span className="badge bg-primary">{u.rol}</span></td>

                          <td className="text-end">
                            <button className="btn btn-warning btn-sm me-2" onClick={() => startEdit(u)}>
                              Editar
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.id)}>
                              Eliminar
                            </button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}

                  {users.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center py-3 text-muted">
                        No hay usuarios registrados.
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
