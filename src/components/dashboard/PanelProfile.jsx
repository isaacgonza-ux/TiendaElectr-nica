import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import { FaLock, FaSave, FaEdit, FaTrash, FaSearch,FaUser } from "react-icons/fa";
import "../../style/Dashboard.css"; 


const PROFILE_KEY = "user_profile_v1";

const defaultProfile = {
  avatar:"",
  name: "Juan Pérez",
  email: "admin@mitienda.cl",
  phone: "+56 9 1234 5678",
  role: "Administrador",
  theme: "light",
  password: "",
  newPassword: "",
  confirmPassword: ""
};


export default function PanelProfile(){
    const [profile, setProfile] = useState(defaultProfile);
    const [message, setMessage] = useState("");

    /*CARGAR PERFIL*/
    useEffect(()=>{
        const saved = localStorage.getItem(PROFILE_KEY);
        if(saved ){
            setProfile(JSON.parse(saved));
        }
    },[])


    const handleChange = (e) => {
        const {name, value} = e.target;
        setProfile(p =>({ ...p,[name] :value}));
    };


    const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
        setProfile(p => ({
        ...p,
        avatar: reader.result // base64
        }));
    };
    reader.readAsDataURL(file);
    };



    const saveProfile = () => {
        if(profile.confirmPassword !== profile.newPassword){
            setMessage("LAS CONTRASEÑAS NO COINCIDEN");
            return;
        }
    

    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
        setMessage("PERFIL ACTUALIZADO ");


    setProfile(p => ({
        ...p,
        password:"",
        newPassword:"",
        confirmPassword:""
    }));
};



return (
  <div className="d-flex">
    <Sidebar />

    <div className="main-content">
      {/* TOPBAR */}
      <div className="topbar d-flex align-items-center">
        <div>
          <h4 className="m-0">
            <FaUser /> Perfil
          </h4>
          <small className="text-muted">
            Configura tu información personal
          </small>
        </div>
      </div>

        {/* FOTO DE PERFIL */}
    <div className="card mb-4 shadow-sm">
    <div className="card-header fw-bold">
        <FaUser className="me-2" />
        Foto de perfil
    </div>

    <div className="card-body d-flex align-items-center gap-4">
        {/* PREVIEW */}
        <div>
        <img
            src={
            profile.avatar ||
            "https://i.pinimg.com/originals/79/f7/bf/79f7bf1046e35bfa8b0904929ce8c5c0.jpg"
            }
            alt="Avatar"
            className="rounded-circle border"
            style={{
            width: 120,
            height: 120,
            objectFit: "cover"
            }}
        />
        </div>

    {/* INPUT */}
    <div>
      <input
        type="file"
        accept="image/*"
        className="form-control"
        onChange={handleAvatarChange}
      />
      <small className="text-muted">
        JPG o PNG • máx recomendado 1MB
      </small>
    </div>
  </div>
</div>


      <div className="dashboard-container mt-4">
        {/* INFORMACIÓN PERSONAL */}
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-bold">
            <FaUser className="me-2" />
            Información personal
          </div>

          <div className="card-body row g-3">
            <div className="col-md-6">
              <label className="form-label">Nombre</label>
              <input
                className="form-control"
                name="name"
                value={profile.name}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                value={profile.email}
                disabled
              />
            </div>
          </div>
        </div>

        {/* SEGURIDAD */}
        <div className="card mb-4 shadow-sm">
          <div className="card-header fw-bold">
            <FaLock className="me-2" />
            Seguridad
          </div>

          <div className="card-body row g-3">
            <div className="col-md-4">
              <input
                type="password"
                className="form-control"
                placeholder="Nueva contraseña"
                name="newPassword"
                value={profile.newPassword}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <input
                type="password"
                className="form-control"
                placeholder="Confirmar contraseña"
                name="confirmPassword"
                value={profile.confirmPassword}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {message && (
          <div className="alert alert-info">{message}</div>
        )}

        <div className="text-end">
          <button className="btn btn-primary px-4" onClick={saveProfile}>
            <FaSave className="me-2" />
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  </div>
);
};