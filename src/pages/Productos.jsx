import ProductCard from '../components/ProductCard';
import { products } from '../data/ProductData';
import '../style/Productos.css'


function Home() {
    return (
        <main>
            <section className="product-container">
                <div className="product-header">
                    <h2>Bienvenido a Tecno</h2>
                    <p>Explora nuestros productos de tecnología de última generación</p>
                </div>
                <div className='products-grid'>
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
        </main>
    );
}
export default Home;