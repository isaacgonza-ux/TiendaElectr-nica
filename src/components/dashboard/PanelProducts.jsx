import React, { useEffect, useState } from "react";
import DashboardLayout from "./DashboardLayout";
import { FaBox } from "react-icons/fa";

const STORAGE_KEY = "productos";


//PRODUCTOS EJEMPLO

const sampleProducts = [
    {id:1,nombre:"Laptop Gamer", precio: 650000,descripcion:"Laptop para jugar como un pro",categoria:"Computación",stock:50},
    {id:2,nombre: "Mouse Gamer XTR", precio: 25990,descripcion:"Mouse increíble", categoria: "Periféricos", stock: 25 },
];


export default function PanelProducts(){
  const [products, setProducts] = useState([]);
    const [form,setForm] = useState({nombre:"",precio:"",descripcion:"",categoria:"",stock:""});
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({nombre:"",precio:"",descripcion:"",categoria:"",stock:""});


    //CARGAR DATOS DE LOCALSTORAGE
    useEffect(() => {
        const raw = localStorage.getItem(STORAGE_KEY);
        if(raw){
            try{
                setProducts(JSON.parse(raw));
            }catch{
                setProducts(sampleProducts)
            }
        }else{
            setProducts(sampleProducts);
        }
    },[]);


    //GUARDAR EN LOCALSTORAGE

    useEffect(()=>{
        localStorage.setItem(STORAGE_KEY,JSON.stringify(products));
    },[products])

    //LISTAR PRODUCTOS
    const handleListAll = () => {
        localStorage.setItem(STORAGE_KEY,JSON.stringify(sampleProducts));
        setProducts(sampleProducts); 
    };

    //AGREGAR PRODUCTOS
    const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

    const handleAdd = (e) => {
        e.preventDefault();
        if (!form.nombre.trim() || !form.precio || !form.categoria.trim()) {
        return alert("Nombre, precio y categoría son obligatorios.");
    }

    const nextId = products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    const newProduct = { id: nextId, ...form, precio: Number(form.precio), stock: Number(form.stock) };

    setProducts((p) => [newProduct, ...p]);
    setForm({ nombre: "", precio: "",descripcion:"", categoria: "", stock: "" });
  };


  //EDITAR PRODUCTO
  const handleEditChange = (e) => {
  const { name, value } = e.target;
  setEditForm((prev) => ({ ...prev, [name]: value }));
};



   const startEdit = (p) => {
    setEditingId(p.id);
    setEditForm({
      nombre: p.nombre,
      precio: p.precio,
      descripcion:p.descripcion,
      categoria: p.categoria,
      stock: p.stock,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ nombre: "", precio: "",descripcion:"", categoria: "", stock: "" });
  };


  const saveEdit = (e) => {
    e.preventDefault();
    setProducts((list) =>
      list.map((p) =>
        p.id === editingId ? { ...p, ...editForm, precio: Number(editForm.precio), stock: Number(editForm.stock) } : p
      )
    );
    cancelEdit();
  };


  //ELIMINAR PRODUCTO
   const handleDelete = (id) => {
    if (!window.confirm("¿Eliminar producto?")) return;
    setProducts((list) => list.filter((p) => p.id !== id));
  };

  //VACIAR TODO
  const handleClearAll = () => {
    if (!window.confirm("¿Vaciar todos los productos?")) return;
    setProducts([]);
  };



  return (
    <DashboardLayout>
      <h2 className="mb-3 fw-bold text-dark">Gestión de Productos</h2>
      <p className="text-muted">Administra los productos de tu tienda.</p>

      {/* FORMULARIO */}
      <div className="card p-4 shadow-sm border-0 mb-4">
            <h5 className="mb-3">Agregar Producto</h5>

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
                <label className="form-label">Precio</label>
                <input
                  name="precio"
                  type="number"
                  className="form-control"
                  value={form.precio}
                  onChange={handleFormChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Descripción</label>
                <input
                  name="descripcion"
                  type="text"
                  className="form-control"
                  value={form.descripcion}
                  onChange={handleFormChange}
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Categoría</label>
                <input
                  name="categoria"
                  className="form-control"
                  value={form.categoria}
                  onChange={handleFormChange}
                />
              </div>

              <div className="col-md-3">
                <label className="form-label">Stock</label>
                <input
                  name="stock"
                  type="number"
                  className="form-control"
                  value={form.stock}
                  onChange={handleFormChange}
                />
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button className="btn btn-primary w-100">Añadir</button>
              </div>
            </form>
          </div>

          {/* TABLA */}
          <div className="card shadow-sm border-0">
            <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
              <span className="fw-bold">Lista de Productos</span>

              <div className="d-flex gap-2">
                <button className="btn btn-outline-light btn-sm" onClick={handleClearAll}>Vaciar Todo</button>
                <button className="btn btn-outline-light btn-sm" onClick={handleListAll}>Listar Productos</button>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Descripción</th>
                    <th>Categoría</th>
                    <th>Stock</th>
                    <th className="text-end">Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>

                      {editingId === p.id ? (
                        <>
                          <td>
                            <input name="nombre" className="form-control" value={editForm.nombre} onChange={handleEditChange} />
                          </td>

                          <td>
                            <input name="precio" type="number" className="form-control" value={editForm.precio} onChange={handleEditChange} />
                          </td>

                          <td>
                            <input name="descripcion" type="text" className="form-control" value={editForm.descripcion} onChange={handleEditChange} />
                          </td>

                          <td>
                            <input name="categoria" className="form-control" value={editForm.categoria} onChange={handleEditChange} />
                          </td>

                          <td>
                            <input name="stock" type="number" className="form-control" value={editForm.stock} onChange={handleEditChange} />
                          </td>

                          <td className="text-end">
                            <button className="btn btn-success btn-sm me-2" onClick={saveEdit}>Guardar</button>
                            <button className="btn btn-secondary btn-sm" onClick={cancelEdit}>Cancelar</button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{p.nombre}</td>
                          <td>${p.precio.toLocaleString()}</td>
                          <td>{p.descripcion}</td>
                          <td>{p.categoria}</td>
                          <td>{p.stock}</td>

                          <td className="text-end">
                            <button className="btn btn-warning btn-sm me-2" onClick={() => startEdit(p)}>
                              Editar
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>
                              Eliminar
                            </button>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}

                  {products.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center py-3 text-muted">
                        No hay productos registrados.
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>

            </div>

                  
    </DashboardLayout>
  )
}

