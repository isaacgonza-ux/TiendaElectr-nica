import "../style/ProductDetail.css";
import { FiShoppingCart } from "react-icons/fi";
import { useState } from "react";
import CarouselProduct from "../components/CarouselProduct";
import RecommendedProducts from "../components/RecommendedProducts"
import ProductCard from "../components/ProductCard";
import { products } from "../data/ProductData";
import ProductReviews from "../components/ProductsReviews";
import { useParams } from "react-router-dom";
import { useCart } from "../components/cart/CartContext";

export default function ProductDetail() {

  
 

  const {id} = useParams();
  const {addCart} = useCart();

  const formatCLP = (num) => 
    new Intl.NumberFormat('es-CL', { 
      style: 'currency', 
      currency: 'CLP', 
      maximumFractionDigits: 0 
    }).format(num);


  const product = products.find((p) => p.id === parseInt(id));

  if(!product){
    return (
      <div className="product-detail-container">
        <h2>Producto no existe</h2>
      </div>
    );
  }

  const recommendedProducts = products
  .filter(p => p.id !== product.id)
  .slice(0, 4);


  return (
    <div className="product-detail-container">
      <div className="product-detail-card">

        {/* CARRUSEL */}
        <div className="product-image">
          <CarouselProduct images={product.images} />
        </div>

        {/* INFO */}
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="subtitle">{product.subtitle}</p>

          <div className="price">
            <span className="current">{formatCLP(product.price)}</span>
            <span className="old">{formatCLP(product.oldPrice)}</span>
          </div>

          <ul className="features">
            {product.features.map((f, i) => (
              <li key={i}>✔ {f}</li>
            ))}
          </ul>

          <p className="description">{product.description}</p>

          {/* Botón funcional conectado al Carrito */}
          <button className="btn-add" onClick={() => addCart(product)}>
            <FiShoppingCart /> Agregar al carrito
          </button>
         </div>
        </div>


      {/* 🔽 SECCIÓN DETALLADA */}
      <section className="product-extra">

        {/* DESCRIPCIÓN */}
        <div className="extra-block">
          <h2>Descripción detallada</h2>
          <p>
            La <strong>{product.name}</strong> de la marca <strong>{product.brand}</strong>
            es una solución de alta calidad diseñada para satisfacer tus necesidades tecnológicas.
          </p>
          <p>
           {product.description}
          </p>
        </div>

        {/* ESPECIFICACIONES */}
        <div className="extra-block">
         <h2>Especificaciones técnicas</h2>
        <ul className="specs">
          <li><span>Marca</span><span>{product.brand}</span></li>
          {product.features?.map((f, i) => (
            <li key={i}><span>Ref. {i+1}</span><span>{f}</span></li>
          ))}
        </ul>
      </div>

      </section>

      {/* ⭐ PRODUCTOS RECOMENDADOS */}
      <section className="recommended-section">
      <h2>Productos recomendados</h2>

      <div className="recommended-grid">
        {recommendedProducts.map(p => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </section>
        {/*REVIEW*/}
    <ProductReviews reviews={product.reviewsData} />


    </div>
  );
};
