import React from "react";
import { FiChevronRight } from "react-icons/fi";
import "../style/OfferCard.css"

export default function OfferCard({title,subtitle,discount,imageOffer}){


    return (
       
        <div className="offer-card">
            {/* Contenedor principal de la imagen */}
            <div className="offer-image-wrapper">
                <img src={imageOffer} alt={title} className="offer-bg-image" />
                
                {/* Capa de Overlay Transparente */}
                <div className="offer-overlay">
                    <div className="offer-badge">
                        <span className="fire-icon">🔥</span>
                        <span className="discount-text">{discount}</span>
                    </div>

                    <div className="offer-text-content">
                        <h2 className="offer-title">{title}</h2>
                        <p className="offer-subtitle">{subtitle}</p>
                        <button className="offer-btn">
                            Ver todas las ofertas <FiChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}