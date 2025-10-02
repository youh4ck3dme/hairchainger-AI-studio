
import React from 'react';
import { useCart } from '../context/CartContext';
import { useTranslation } from '../hooks/useTranslation';
import { CartItem } from '../types';

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);


const Cart: React.FC = () => {
    const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
    const { t } = useTranslation();

    const handleQuantityChange = (id: string, newQuantity: string) => {
        const quantity = parseInt(newQuantity, 10);
        if (!isNaN(quantity)) {
            updateQuantity(id, quantity);
        }
    };

    return (
        <>
            <div 
                className={`cart-overlay ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} 
                onClick={() => setIsCartOpen(false)}
            />
            <aside className={`cart-panel ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-serif font-bold text-black">{t('cart_title')}</h2>
                    <button onClick={() => setIsCartOpen(false)} className="text-gray-500 hover:text-black transition-colors" aria-label="Close cart">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex-grow p-6 overflow-y-auto">
                    {cartItems.length === 0 ? (
                        <p className="text-center text-gray-500 py-10">{t('cart_empty')}</p>
                    ) : (
                        <ul className="space-y-6">
                            {cartItems.map(item => (
                                <li key={item.id} className="flex gap-4">
                                    <img src={item.image} alt={t(item.nameId)} className="w-20 h-20 object-cover rounded-md" />
                                    <div className="flex-grow">
                                        <h3 className="font-bold text-black">{t(item.nameId)}</h3>
                                        <p className="text-sm text-gray-500">{(item.price * item.quantity).toFixed(2)} €</p>
                                        <div className="flex items-center justify-between mt-2">
                                            <input 
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                                                className="w-16 p-1 border border-gray-300 rounded-md text-center"
                                                aria-label={t('cart_quantity')}
                                            />
                                            <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors" aria-label={t('cart_remove')}>
                                                <TrashIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-gray-200">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-lg font-semibold text-black">{t('cart_subtotal')}</span>
                            <span className="text-xl font-bold text-black">{cartTotal.toFixed(2)} €</span>
                        </div>
                        <button className="w-full btn-primary text-base" disabled title={t('blogComingSoon')}>
                            {t('cart_checkout')}
                        </button>
                    </div>
                )}
            </aside>
        </>
    );
};

export default Cart;
