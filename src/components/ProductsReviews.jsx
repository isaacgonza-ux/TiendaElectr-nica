import { FaStar } from "react-icons/fa";
import "../style/ProductsReviews.css";

export default function ProductReviews({ reviews }) {

  const average =
    reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  return (
    <section className="reviews-section">
      <h2>Calificaciones de clientes</h2>

      {/* RESUMEN */}
      <div className="reviews-summary">
        <div className="rating-big">
          <span>{average.toFixed(1)}</span>
          <div className="stars">
            {[1,2,3,4,5].map(i => (
              <FaStar
                key={i}
                className={i <= Math.round(average) ? "active" : ""}
              />
            ))}
          </div>
          <small>{reviews.length} reseñas</small>
        </div>
      </div>

      {/* LISTA */}
      <div className="reviews-list">
        {reviews.map((r, i) => (
          <div className="review-card" key={i}>
            <div className="review-header">
              <strong>{r.user}</strong>
              <div className="stars">
                {[1,2,3,4,5].map(i => (
                  <FaStar
                    key={i}
                    className={i <= r.rating ? "active" : ""}
                  />
                ))}
              </div>
            </div>

            <p className="review-comment">{r.comment}</p>
            <small className="review-date">{r.date}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
