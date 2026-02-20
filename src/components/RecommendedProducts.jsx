import ProductCard from "./ProductCard";
import "../style/RecommendedProducts.css";

export default function RecommendedProducts({ products }) {
  return (
    <section className="recommended">
      <h2>Productos recomendados</h2>

      <div className="recommended-grid">
        {products.map((product) => (
                        <ProductCard 
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            description={product.description}
                            price={product.price}
                            oldprice={product.oldPrice}
                            discount={product.discount}
                            colors={product.colors}
                            imageUrl={product.imageUrl}
                        />
        ))}
      </div>
    </section>
  );
}
