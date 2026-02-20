import React from "react";
import { FaShoppingBag, FaBox, FaUsers } from "react-icons/fa";

export default function StatsCards() {
    return(

        
        <div className="row g-3">
            {/*  Card 1: Usuarios */}
            <div className="col-md-4">
                <div className="card stat-card stat-blue">
                    <FaShoppingBag size={40} />
                    <h3>1,234</h3>
                    <p>Compras</p>

                </div>
            </div>

             {/* Card 2: Clientes */}
                 <div className="col-md-4">
                    <div className="card stat-card stat-green">
                        <FaBox size={40} />
                        <h3>400</h3>
                        <p>Productos</p>
                    </div>
                </div>


                {/* Card 3: Ventas */}
                 <div className="col-md-4">
                <div className="card stat-card stat-yellow">
                    <FaUsers size={40} />
                    <h3>890</h3>
                    <p>Usuarios</p>
                </div>
            </div>

        </div>
    )
}