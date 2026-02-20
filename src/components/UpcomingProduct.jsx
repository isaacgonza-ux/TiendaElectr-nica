import React from "react";
import { FiBell, FiCalendar } from "react-icons/fi";
import "../style/UpcomingProduct.css"


export default function UpcomingProduct(){
    const gameData = {
        title: "GTA VI",
        releaseDate: "Primavera 2025",
        description: "El juego más esperado del año esta llegando a nuestra tienda.",
        image: "https://www.rockstargames.com/VI/_next/image?url=%2FVI%2F_next%2Fstatic%2Fmedia%2FJason_and_Lucia_02_With_Logos_landscape.93ab5523.jpg&w=1920&q=75",
        category:"PRÓXIMO LANZAMIENTO"
    };

    return(
        <section className="upcoming-section">
            <div className="upcoming-container">
                <img src={gameData.image} alt={gameData.title} className="upcoming-bg" />
                
                <div className="upcoming-overlay">
                    <div className="upcoming-content">
                        <span className="upcoming-tag">{gameData.category}</span>
                        <h1 className="upcoming-title">{gameData.title}</h1>
                        <p className="upcoming-description">{gameData.description}</p>
                        
                        <div className="upcoming-info">
                            <div className="info-item">
                                <FiCalendar className="info-icon" />
                                <span>{gameData.releaseDate}</span>
                            </div>
                        </div>

                        <div className="upcoming-actions">
                            <button className="btn-preorder">Pre-ordenar ahora</button>
                            <button className="btn-notify">
                                <FiBell /> Notificarme
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}