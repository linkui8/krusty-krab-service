import { useState } from 'react';
import { products } from '../data';


export default function ProductList() {
    const [searchTerm, setSerachTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const filteredProducts = products.filter(p => activeCategory === 'All' || p.category === activeCategory);

    return (
    <section className='p-6 flex gap-10 justify-center'>
        {['All', 'Dish', 'Appetizer', 'Drink', 'Combo'].map(category => (

        <button 
            key = {category}
            onClick= {() => setActiveCategory(category)}
            className={`flex items-center gap-1 rounded-full px-6 py-1 
                font-crusty ${activeCategory === category ? 'bg-krusty-dark ' : 'bg-krusty-wood'} text-krusty-sand text-2xl md:text-2xl`}>
            {category}
        </button>

        ))}
    </section>
    );
}