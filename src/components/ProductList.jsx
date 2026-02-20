import React from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/ProductData";

function ProductList() {
    return (
        <div className="product-list">
            {products.map((product) => (
                <ProductCard key={product.id}{...product} />
            ))}
        </div>
    );
}

export default ProductList;
