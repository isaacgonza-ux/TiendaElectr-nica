
import React from "react";
import { Link } from "react-router-dom";
import "../style/Carousel.css";

export default function Carousel() {
  const slides = [
    {
      id: 1,
      img: "https://images.pexels.com/photos/7199194/pexels-photo-7199194.jpeg",
      alt: "Juego destacado 1",
      title: "¡Hasta un 70% de descuento en los mejores juegos!",
      subtitle: "Más de 500 juegos disponibles en nuestro catálogo",
      link: "/descuentos"
    },
    {
      id: 2,
      img: "https://aws-obg-image-lb-3.tcl.com/content/dam/brandsite/product/tv/p/98p745/lifestyle-image/lifestyle-3-2.jpg",
      alt: "Juego destacado 2",
      title: "Catálogo con +500 juegos",
      subtitle: "Los títulos más nuevos al mejor precio",
      link: "/catalogo"
    },
    {
      id: 3,
      img: "https://images2.alphacoders.com/137/thumb-1920-1370582.jpeg",
      alt: "Entrega inmediata",
      title: "Entrega inmediata",
      subtitle: "Recibe tu juego al instante después de comprar",
      link: "/catalogo"
    }
  ];

  return (
    <div data-testid="carrusel"
      id="portadaCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="3000" // cambia de slide cada 3 segundos
    >
      <div className="carousel-inner">
        {slides.map((slide, index) => (  // Itera sobre los slides
          <div
            key={slide.id}  // Usa el id como key para mostrar la imagen
            className={`carousel-item ${index === 0 ? "active" : ""}`}  // activa el primer slide
          >
            <Link to={slide.link}>
              <img
                src={slide.img}
                className="d-block w-100"
                alt={slide.alt}
                style={{ objectFit: "cover", maxHeight: "500px" }}
              />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
                <h1 className="text-warning">{slide.title}</h1>
                <p>{slide.subtitle}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

