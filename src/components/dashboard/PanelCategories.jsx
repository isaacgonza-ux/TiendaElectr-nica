import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import { FaTags, FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import "../../style/Dashboard.css"; 

const STORAGE_KEY = "categories_v1";

const initialCategories = [
  { id: 1, name: "Computación", description: "Productos tecnológicos" },
  { id: 2, name: "Periféricos", description: "Mouse, teclados, audífonos" },
  { id: 3, name: "Accesorios", description: "Cables, soportes, fundas" }
];

export default function PanelCategories() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ id: null, name: "", description: "" });
  const [editing, setEditing] = useState(false);

  /* ==========================
     CARGA / PERSISTENCIA
  ========================== */
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    setCategories(raw ? JSON.parse(raw) : initialCategories);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  }, [categories]);

  /* ==========================
     FILTRADO
  ========================== */
  const filtered = useMemo(() => {
    if (!search.trim()) return categories;
    const q = search.toLowerCase();
    return categories.filter(
      c =>
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [categories, search]);

  /* ==========================
     CRUD ACTIONS
  ========================== */
  const resetForm = () => {
    setForm({ id: null, name: "", description: "" });
    setEditing(false);
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("El nombre es obligatorio");
      return;
    }

    if (editing) {
      setCategories(list =>
        list.map(c => (c.id === form.id ? form : c))
      );
    } else {
      setCategories(list => [
        ...list,
        { ...form, id: Date.now() }
      ]);
    }

    resetForm();
  };

  const handleEdit = category => {
    setForm(category);
    setEditing(true);
  };

  const handleDelete = id => {
    if (!window.confirm("¿Eliminar categoría?")) return;
    setCategories(list => list.filter(c => c.id !== id));
  };

  /* ==========================
     UI
  ========================== */
  return (
    <div className="d-flex">
      <Sidebar />

      <div className="main-content">
        {/* TOPBAR */}
        <div className="topbar d-flex justify-content-between align-items-center">
          <div>
            <h4 className="m-0">
              <FaTags /> Panel de Categorías
            </h4>
            <small className="text-muted">
              Crear, editar y eliminar categorías
            </small>
          </div>

          <div className="input-group" style={{ width: 300 }}>
            <span className="input-group-text">
              <FaSearch />
            </span>
            <input
              className="form-control"
              placeholder="Buscar categoría..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="dashboard-container mt-4">
          <div className="row g-4">
            {/* FORMULARIO */}
            <div className="col-md-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6 className="fw-bold mb-3">
                    {editing ? "Editar categoría" : "Nueva categoría"}
                  </h6>

                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Nombre</label>
                      <input
                        className="form-control"
                        value={form.name}
                        onChange={e =>
                          setForm({ ...form, name: e.target.value })
                        }
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Descripción</label>
                      <textarea
                        className="form-control"
                        rows={3}
                        value={form.description}
                        onChange={e =>
                          setForm({
                            ...form,
                            description: e.target.value
                          })
                        }
                      />
                    </div>

                    <div className="d-flex gap-2">
                      <button className="btn btn-primary w-100">
                        <FaPlus /> {editing ? "Actualizar" : "Crear"}
                      </button>

                      {editing && (
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          onClick={resetForm}
                        >
                          Cancelar
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* TABLA */}
            <div className="col-md-8">
              <div className="card shadow-sm">
                <div className="card-body p-0">
                  <table className="table mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th className="text-end">Acciones</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filtered.map(c => (
                        <tr key={c.id}>
                          <td>{c.name}</td>
                          <td className="text-muted">
                            {c.description}
                          </td>
                          <td className="text-end">
                            <div className="d-flex justify-content-end gap-2">
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => handleEdit(c)}
                              >
                                <FaEdit />
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDelete(c.id)}
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {filtered.length === 0 && (
                        <tr>
                          <td
                            colSpan="3"
                            className="text-center text-muted p-4"
                          >
                            No hay categorías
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
      </div>
    </div>
  );
}
