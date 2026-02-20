import { useState } from "react";
import "../style/CarouselProduct.css";

export default function CarouselProduct({ images, alt }) {
  const [current, setCurrent] = useState(0);

  const prevImage = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextImage = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="carouselP">
      <div className="carouselP-image-wrapper">
        <button className="carouselP-btn left" onClick={prevImage}>‹</button>

        <div
          className="carouselP-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              className="carouselP-image"
              alt={`${alt} ${index + 1}`}
            />
          ))}
        </div>

        <button className="carouselP-btn right" onClick={nextImage}>›</button>
      </div>

      <div className="carouselP-dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === current ? "active" : ""}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}
