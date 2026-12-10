import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { formatCurrency, resolveImagePath } from '../utils/helpers';

const FALLBACK_IMAGE = '/assets/images/campus-fallback.jpg';
const CHECKOUT_REDIRECT_DELAY_MS = 1200;

function resolveCartItem(item, products) {
    const isSelected = item.selected !== false;
    if (item.isTuck) {
        return {
            id: item.productId,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: item.quantity,
            sellerName: 'Campus Tuck Shop',
            selected: isSelected
        };
    }
    const product = products.find((prod) => prod.id === item.productId);
    if (!product) return null;
    return {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: item.quantity,
        sellerName: product.sellerName,
        selected: isSelected
    };
}

function calculateSelectedTotal(items) {
    return items
        .filter((curr) => curr.selected)
        .reduce((acc, curr) => acc + curr.price * curr.quantity, 0);
}

export default function CartPage() {
    const { cart, products, toggleCartSelection, updateCartQuantity, removeFromCart, checkoutCart } = useApp();
    const navigate = useNavigate();

    const detailedItems = useMemo(
        () => cart.map((item) => resolveCartItem(item, products)).filter(Boolean),
        [cart, products]
    );

    const grandTotal = useMemo(
        () => calculateSelectedTotal(detailedItems),
        [detailedItems]
    );

    const handleCheckout = () => {
        const res = checkoutCart();
        if (res.requireLogin) {
            setTimeout(() => navigate('/login'), CHECKOUT_REDIRECT_DELAY_MS);
        } else if (res.ok) {
            setTimeout(() => navigate('/orders'), CHECKOUT_REDIRECT_DELAY_MS);
        }
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--secondary-blue)', color: 'var(--neutral-white)', padding: '2rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2rem', color: 'var(--neutral-white)' }}>
                        <span aria-hidden="true">🛒</span> Shopping Cart
                    </h1>
                    <p style={{ color: '#EBF2FF' }}>Review your campus items before checkout</p>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem' }} className="responsive-layout">
                        <div id="cart-items-container">
                            {detailedItems.length === 0 ? (
                                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                    <div aria-hidden="true" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🛒</div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                                        Your cart is waiting for something awesome
                                    </h3>
                                    <p style={{ color: 'var(--neutral-text-muted)', marginBottom: '1.5rem' }}>
                                        Explore marketplace or tuck shop to add items.
                                    </p>
                                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                        <Link to="/marketplace" className="btn btn-primary">
                                            Browse Marketplace
                                        </Link>
                                        <Link to="/tuck-shop" className="btn btn-accent">
                                            Explore Tuck Shop
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                detailedItems.map((item) => {
                                    const subtotal = item.price * item.quantity;
                                    return (
                                        <div
                                            key={item.id}
                                            className="card"
                                            style={{
                                                padding: '1.25rem',
                                                marginBottom: '1rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                gap: '1rem',
                                                opacity: item.selected ? 1 : 0.5,
                                                transition: 'opacity 0.3s'
                                            }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 2 }}>
                                                <input
                                                    type="checkbox"
                                                    aria-label={`Select ${item.name} for checkout`}
                                                    checked={item.selected}
                                                    onChange={(e) => toggleCartSelection(item.id, e.target.checked)}
                                                    style={{ width: '20px', height: '20px', accentColor: 'var(--accent-orange)', cursor: 'pointer', flexShrink: 0 }}
                                                />
                                                <img
                                                    src={resolveImagePath(item.image)}
                                                    alt={item.name}
                                                    style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
                                                    onError={(e) => {
                                                        e.currentTarget.src = FALLBACK_IMAGE;
                                                    }}
                                                />
                                                <div>
                                                    <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.name}</h4>
                                                    <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)' }}>
                                                        Seller: <strong>{item.sellerName}</strong>
                                                    </span>
                                                    <div style={{ fontWeight: 700, color: 'var(--primary-charcoal)', marginTop: '4px' }}>
                                                        {formatCurrency(item.price)} each
                                                    </div>
                                                </div>
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <button
                                                    type="button"
                                                    aria-label={`Decrease quantity of ${item.name}`}
                                                    onClick={() => updateCartQuantity(item.id, -1)}
                                                    className="btn btn-outline btn-sm"
                                                    style={{ width: '32px', height: '32px', padding: 0 }}
                                                >
                                                    -
                                                </button>
                                                <span style={{ fontWeight: 700, fontSize: '1rem', width: '30px', textAlign: 'center' }}>
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    aria-label={`Increase quantity of ${item.name}`}
                                                    onClick={() => updateCartQuantity(item.id, 1)}
                                                    className="btn btn-outline btn-sm"
                                                    style={{ width: '32px', height: '32px', padding: 0 }}
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <div style={{ textAlign: 'right', minWidth: '110px' }}>
                                                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary-charcoal)' }}>
                                                    {formatCurrency(subtotal)}
                                                </div>
                                                <button
                                                    type="button"
                                                    aria-label={`Remove ${item.name} from cart`}
                                                    onClick={() => removeFromCart(item.id)}
                                                    style={{ background: 'none', border: 'none', color: 'var(--danger-red)', fontSize: '0.8rem', cursor: 'pointer', marginTop: '4px' }}
                                                >
                                                    Remove <span aria-hidden="true">🗑️</span>
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        {detailedItems.length > 0 && (
                            <div id="cart-summary-container">
                                <div className="card" style={{ padding: '1.5rem', position: 'sticky', top: '100px' }}>
                                    <h3
                                        style={{
                                            fontSize: '1.2rem',
                                            marginBottom: '1.25rem',
                                            paddingBottom: '0.75rem',
                                            borderBottom: '1px solid var(--neutral-border)'
                                        }}
                                    >
                                        Order Summary
                                    </h3>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: 'var(--neutral-text-muted)' }}>
                                        <span>Subtotal</span>
                                        <span style={{ fontWeight: 600, color: 'var(--primary-charcoal)' }}>Included</span>
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: 'var(--neutral-text-muted)' }}>
                                        <span>Campus Delivery / Pickup</span>
                                        <span style={{ color: 'var(--success-green)', fontWeight: 600 }}>FREE (Hostel Handover)</span>
                                    </div>

                                    <div
                                        style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            marginTop: '1.25rem',
                                            paddingTop: '1rem',
                                            borderTop: '2px dashed var(--neutral-border)',
                                            fontSize: '1.25rem',
                                            fontWeight: 800
                                        }}
                                    >
                                        <span>Total Amount</span>
                                        <span id="cart-grand-total" style={{ color: 'var(--secondary-blue)' }}>
                                            {formatCurrency(grandTotal)}
                                        </span>
                                    </div>

                                    <button type="button" onClick={handleCheckout} className="btn btn-accent btn-block btn-lg" style={{ marginTop: '1.5rem' }}>
                                        <span aria-hidden="true">⚡</span> Place Order
                                    </button>

                                    <p style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', textAlign: 'center', marginTop: '1rem' }}>
                                        <span aria-hidden="true">ℹ️</span> Order placed successfully. You will be connected with the seller on WhatsApp to coordinate cash/UPI payment on delivery.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

