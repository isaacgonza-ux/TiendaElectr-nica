import Carousel from '../components/Carousel';
import ProductCard from '../components/ProductCard';
import { products } from '../data/ProductData';
import '../style/home.css'
import OfferCard from '../components/OfferCard';
import { offerData } from '../data/OfferData';
import UpcomingProduct from '../components/UpcomingProduct';




function Home() {
    return (
        <main>
            <Carousel/>
            <section className="home-container">
                <div className="home-header">
                    <h2>Bienvenido a Tecno</h2>
                    <p>Explora nuestros productos de tecnología de última generación</p>
                </div>

                <div className='offers-wrapper'>
                    {offerData.map((offer) => (
                        <OfferCard
                            key={offer.id}
                            title={offer.title}
                            subtitle={offer.subtitle}
                            discount={offer.discount}
                            imageOffer={offer.imageOffer}/>
                    ))}
                  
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
            <section className='upcoming-wrapper'>
                    <UpcomingProduct/>
                </section>
        </main>
    );
}
export default Home;