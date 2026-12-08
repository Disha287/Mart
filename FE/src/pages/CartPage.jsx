import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { formatCurrency, resolveImagePath } from '../utils/helpers';

export default function CartPage() {
    const { cart, products, toggleCartSelection, updateCartQuantity, removeFromCart, checkoutCart } = useApp();
    const navigate = useNavigate();

    const detailedItems = useMemo(() => {
        const list = [];
        cart.forEach((item) => {
            const isSelected = item.selected !== false;
            if (item.isTuck) {
                list.push({
                    id: item.productId,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    quantity: item.quantity,
                    sellerName: 'Campus Tuck Shop',
                    selected: isSelected
                });
            } else {
                const p = products.find((prod) => prod.id === item.productId);
                if (p) {
                    list.push({
                        id: p.id,
                        name: p.name,
                        price: p.price,
                        image: p.image,
                        quantity: item.quantity,
                        sellerName: p.sellerName,
                        selected: isSelected
                    });
                }
            }
        });
        return list;
    }, [cart, products]);

    const grandTotal = useMemo(
        () =>
            detailedItems
                .filter((curr) => curr.selected)
                .reduce((acc, curr) => acc + curr.price * curr.quantity, 0),
        [detailedItems]
    );

    const handleCheckout = () => {
        const res = checkoutCart();
        if (res.requireLogin) {
            setTimeout(() => navigate('/login'), 1200);
        } else if (res.ok) {
            setTimeout(() => navigate('/orders'), 1200);
        }
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--secondary-blue)', color: 'var(--neutral-white)', padding: '2rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2rem', color: 'var(--neutral-white)' }}>🛒 Shopping Cart</h1>
                    <p style={{ color: '#EBF2FF' }}>Review your campus items before checkout</p>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem' }} className="responsive-layout">
                        <div id="cart-items-container">
                            {detailedItems.length === 0 ? (
                                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                    <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🛒</div>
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
                                                    checked={item.selected}
                                                    onChange={(e) => toggleCartSelection(item.id, e.target.checked)}
                                                    style={{ width: '20px', height: '20px', accentColor: 'var(--accent-orange)', cursor: 'pointer', flexShrink: 0 }}
                                                />
                                                <img
                                                    src={resolveImagePath(item.image)}
                                                    alt={item.name}
                                                    style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }}
                                                    onError={(e) => {
                                                        e.currentTarget.src = '/assets/images/campus-fallback.jpg';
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
                                                    onClick={() => removeFromCart(item.id)}
                                                    style={{ background: 'none', border: 'none', color: 'var(--danger-red)', fontSize: '0.8rem', cursor: 'pointer', marginTop: '4px' }}
                                                >
                                                    Remove 🗑️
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
                                        ⚡ Place Order
                                    </button>

                                    <p style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', textAlign: 'center', marginTop: '1rem' }}>
                                        ℹ️ Order placed successfully. You will be connected with the seller on WhatsApp to coordinate cash/UPI payment on delivery.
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

