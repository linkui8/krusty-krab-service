import { useState } from 'react';
import { products } from '../data';
import Modal from 'react-modal';
import ProductModal from './SkillsList'
import { 
    Hamburger, Cup, HotDog, Bread, Boxes,  CupStraw, FrenchFries, BowlFood
} from '@icon-monks/react';


const iconMap = {
    Hamburger, Cup, HotDog, Bread, Boxes, CupStraw, FrenchFries, BowlFood
};

Modal.setAppElement('#root');

export default function ProductList() {
    const [activeCategory, setActiveCategory] = useState('All');
    const filteredProducts = products.filter(p => activeCategory === 'All' || p.category === activeCategory);
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
    <section className='w-full max-w-7xl mx-auto px-6 py-12'>
        <div className="flex flex-wrap gap-4 justify-center mb-12">
        {['All', 'Dish', 'Appetizer', 'Drink', 'Combo'].map(category => (

        <button 
            key = {category}
            onClick= {() => setActiveCategory(category)}
            className={`flex items-center gap-1 rounded-full px-6 py-1 font-crusty text-2xl transition-all duration-300 
                ${activeCategory === category 
                ? 'bg-krusty-dark text-yellow-300 scale-110 shadow-lg shadow-krusty-gold/30' 
                : 'bg-krusty-wood text-krusty-sand hover:scale-105 hover:bg-krusty-wood/80'} 
                text-krusty-sand text-2xl md:text-2xl`}>
            {category}
        </button>
        ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => {
            const IconComponent = iconMap[product.icon];
            return (
            <article
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="group bg-krusty-cream dark:bg-krusty-wood rounded-2xl p-4 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border-2 border-transparent hover:border-krusty-gold"
            >
                <div className="aspect-square overflow-hidden rounded-xl bg-krusty-wood/30 flex items-center justify-center">
                    {IconComponent ? (
                        <IconComponent 
                            size={96} 
                            color="#f5e6c8"
                            weight="regular"
                        />
                        ) : (
                        <span className="font-crusty text-6xl text-krusty-sand">
                            {product.title[0]}
                        </span>
                        )}
                </div>

                <h3 className="mt-4 font-crusty text-xl text-krusty-dark dark:text-yellow-300">
                    {product.title}
                </h3>

                <div className="mt-4 flex items-center justify-between">
                    <span className="font-bold text-lg text-krusty-red">
                        {product.price} $
                    </span>
                    <button className="rounded-full bg-krusty-red hover:bg-krusty-red-dark text-white px-4 py-1.5 text-sm font-semibold transition-colors">
                        BUY
                    </button>
                </div>
          </article>
            );
        })}
      </div>
        <ProductModal
            product={selectedProduct}
            isOpen={selectedProduct !== null}
            onClose={() => setSelectedProduct(null)}
        />
    </section>
    );
}