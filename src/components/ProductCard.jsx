import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import '../style/productcard.css';
import { useNavigate } from "react-router-dom";
import { useCart } from "./cart/CartContext.jsx"

function ProductCard({id,name, description, price, oldprice, discount, colors, imageUrl}) {
  const hasDiscount = !!discount && !!oldprice;
  const navigate = useNavigate();
  const {addCart} = useCart();

  // --- FUNCIÓN FORMATEADORA ---
  const formatCLP = (number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(number);
  };

const goToDetail = () => {

  navigate(`/product-detail/${id}`);
};  

const handleaddCart = (e) =>{
  e.stopPropagation();
  addCart({
    id,
    name,
    price,
    imageUrl
  });
  console.log("Producto agregado al carro")
};


  return (
    <div className="p-card" onClick={goToDetail}>
      <div className="p-card-image-wrapper">
        <img src={imageUrl} alt={name} className="p-card-image" />
        {hasDiscount && (
          <span className="p-card-badge">-{discount}%</span>
        )}
      </div>

      <h3 className="p-card-title">{name}</h3>
      <p className="p-card-description">{description}</p>

      <div className="p-card-colors">
        {colors && colors.map((color, index) => (
          <span key={index} className="p-card-color" style={{backgroundColor: color}}></span>
        ))}
      </div>

      <div className="p-card-prices">
        <span className="p-card-price">{formatCLP(price)}</span>
        {hasDiscount && (
          <span className="p-card-old-price">{formatCLP(oldprice)}</span>
        )}
      </div>

      <button className="p-card-btn" onClick={handleaddCart}>
        <FiShoppingCart className="p-card-btn-icon" />
        Agregar al carrito
      </button>
        
     
    </div>
  );
};

export default ProductCard;

