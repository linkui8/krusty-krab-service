import Modal from 'react-modal';
import { Hamburger, CupStraw, FrenchFries, HotDog, Bread, Cup, Boxes, BowlFood } from '@icon-monks/react';
import './SkillsList.css';
const iconMap = { Hamburger, CupStraw, FrenchFries, HotDog, Bread, Cup, Boxes, BowlFood };

export default function ProductModal({ product, isOpen, onClose }) {
    const IconComponent = product ? iconMap[product.icon] : null;

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            className="modal-content"
            overlayClassName="modal-overlay"
            contentLabel={product?.title || 'Dish'}
        >
            {product && (
                <div className="p-6">
                    <div className="flex justify-center mb-4">
                        <div className="w-32 h-32 rounded-xl bg-krusty-wood/30 flex items-center justify-center">
                            {IconComponent ? (
                                <IconComponent size={80} color="#3a1f0a" weight="regular" />
                            ) : (
                                <span className="font-crusty text-6xl text-krusty-dark">
                                    {product.title[0]}
                                </span>
                            )}
                        </div>
                    </div>

                    <h2 className="font-crusty text-3xl text-center text-krusty-dark dark:text-yellow-300">
                        {product.title}
                    </h2>

                    <p className="text-center text-sm text-slate-500 dark:text-krusty-sand/70 mt-1">
                        {product.category}
                    </p>

                    <p className="mt-4 text-slate-700 dark:text-krusty-sand">
                        {product.description || 'Описание скоро появится...'}
                    </p>

                    {product.ingredients && (
                        <div className="mt-4">
                            <h4 className="font-semibold text-krusty-dark dark:text-krusty-sand">
                                Compound:
                            </h4>
                            <ul className="list-disc list-inside text-slate-700 dark:text-krusty-sand">
                                {product.ingredients.map(item => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {product.calories && (
                        <p className="mt-3 text-sm text-slate-500 dark:text-krusty-sand/70">
                            {product.calories} kilocalories
                        </p>
                    )}

                    <div className="mt-6 flex items-center justify-between">
                        <span className="font-bold text-2xl text-krusty-red">
                            {product.price} $
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={onClose}
                                className="rounded-full bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600 text-krusty-dark dark:text-krusty-sand px-6 py-2 font-semibold transition-colors"
                            >
                                Close
                            </button>
                            <button
                                onClick={() => {
                                    onClose();
                                }}
                                className="rounded-full bg-krusty-red hover:bg-krusty-red-dark text-white px-6 py-2 font-semibold transition-colors"
                            >
                                BUY
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </Modal>
    );
}