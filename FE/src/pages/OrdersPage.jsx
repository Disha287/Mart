import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { buildWhatsAppLink, formatCurrency } from '../utils/helpers';

export default function OrdersPage() {
    const { user, orders, markOrderCompleted, submitOrderRating } = useApp();
    const [tab, setTab] = useState('active');
    const [ratingTarget, setRatingTarget] = useState(null);
    const [ratingStars, setRatingStars] = useState(5);

    const filteredOrders = useMemo(() => {
        let list = orders;
        if (user) {
            list = list.filter((o) => o.buyerId === user.id || o.buyerName === user.name);
        }
        if (tab === 'active') {
            return list.filter((o) => o.status !== 'Completed' && o.status !== 'Cancelled');
        }
        return list.filter((o) => o.status === 'Completed' || o.status === 'Cancelled');
    }, [orders, tab, user]);

    const handleRatingSubmit = () => {
        if (!ratingTarget) return;
        submitOrderRating(ratingTarget.id, Number(ratingStars));
        setRatingTarget(null);
        setRatingStars(5);
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--primary-charcoal)', color: 'var(--neutral-white)', padding: '2rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2rem', color: 'var(--neutral-white)' }}>📦 My Orders &amp; Purchase History</h1>
                    <p style={{ color: '#94A3B8' }}>Track your active campus purchases &amp; coordinate handover with sellers</p>
                </div>
            </div>

            <main className="section">
                <div className="container" style={{ maxWidth: '850px' }}>
                    <div
                        style={{
                            display: 'flex',
                            gap: '1rem',
                            marginBottom: '2rem',
                            borderBottom: '2px solid var(--neutral-border)',
                            paddingBottom: '1rem'
                        }}
                    >
                        <button
                            type="button"
                            className={`btn tab-btn ${tab === 'active' ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setTab('active')}
                        >
                            Active Orders
                        </button>
                        <button
                            type="button"
                            className={`btn tab-btn ${tab === 'completed' ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => setTab('completed')}
                        >
                            Order History
                        </button>
                    </div>

                    <div id="orders-list-container">
                        {filteredOrders.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>📦</div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No {tab} orders found</h3>
                                <p style={{ color: 'var(--neutral-text-muted)', marginBottom: '1.5rem' }}>
                                    You don&apos;t have any {tab} orders right now.
                                </p>
                                <Link to="/marketplace" className="btn btn-primary">
                                    Start Shopping
                                </Link>
                            </div>
                        ) : (
                            filteredOrders.map((o) => {
                                const itemTotal = (o.price || 0) * (o.quantity || 1);
                                const waMsg = `Hi, I placed an order for "${o.productName}" on CampusMart. Order ID: ${o.id}. Total: ${formatCurrency(itemTotal)}. I'd like to coordinate purchase.`;
                                const waUrl = buildWhatsAppLink(o.sellerPhone || '9123456789', waMsg);

                                return (
                                    <div key={o.id} className="card" style={{ padding: '1.5rem', marginBottom: '1.25rem' }}>
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                marginBottom: '1rem',
                                                paddingBottom: '0.75rem',
                                                borderBottom: '1px solid var(--neutral-border)',
                                                flexWrap: 'wrap',
                                                gap: '0.5rem'
                                            }}
                                        >
                                            <div>
                                                <span style={{ fontWeight: 700, fontSize: '1.05rem' }}>Order #{o.id}</span>
                                                <span style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', marginLeft: '0.75rem' }}>
                                                    📅 Date: {o.date || o.orderDate}
                                                </span>
                                            </div>
                                            <span className="badge-tag" style={{ position: 'static', backgroundColor: 'var(--secondary-blue)' }}>
                                                {o.status}
                                            </span>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                                            <div style={{ flex: '1 1 300px' }}>
                                                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.35rem', wordWrap: 'break-word' }}>
                                                    {o.productName}
                                                </h4>
                                                <div style={{ fontSize: '0.9rem', color: 'var(--neutral-text-muted)' }}>
                                                    Seller: <strong>{o.sellerName}</strong>
                                                </div>
                                                <div style={{ fontSize: '0.9rem', color: 'var(--neutral-text-muted)' }}>
                                                    Quantity: {o.quantity} x {formatCurrency(o.price)}
                                                </div>
                                            </div>

                                            <div style={{ textAlign: 'right', flex: '0 0 auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-charcoal)' }}>
                                                    {formatCurrency(itemTotal)}
                                                </div>
                                                <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                    <a
                                                        href={waUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn btn-accent btn-sm"
                                                        style={{ backgroundColor: '#25D366', color: 'white' }}
                                                    >
                                                        💬 WhatsApp Seller
                                                    </a>
                                                    {o.status === 'Completed' && !o.rated && (
                                                        <button
                                                            type="button"
                                                            onClick={() => setRatingTarget(o)}
                                                            className="btn btn-outline btn-sm"
                                                        >
                                                            ⭐ Rate Seller
                                                        </button>
                                                    )}
                                                    {o.status !== 'Completed' && (
                                                        <button
                                                            type="button"
                                                            onClick={() => markOrderCompleted(o.id)}
                                                            className="btn btn-primary btn-sm"
                                                        >
                                                            ✅ Mark Complete
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </main>

            <Modal
                isOpen={Boolean(ratingTarget)}
                onClose={() => setRatingTarget(null)}
                title="⭐ Rate Seller Experience"
                footer={
                    <>
                        <button type="button" onClick={() => setRatingTarget(null)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="button" onClick={handleRatingSubmit} className="btn btn-primary">
                            Submit Rating
                        </button>
                    </>
                }
            >
                <p style={{ marginBottom: '1rem', color: 'var(--neutral-text-muted)' }}>
                    How was your purchase transaction with{' '}
                    <strong style={{ color: 'var(--primary-charcoal)' }}>{ratingTarget?.sellerName}</strong>?
                </p>
                <div className="form-group">
                    <label className="form-label">Select Star Rating (1 to 5 Stars)</label>
                    <select
                        id="rating-stars"
                        className="form-select"
                        value={ratingStars}
                        onChange={(e) => setRatingStars(Number(e.target.value))}
                    >
                        <option value={5}>⭐⭐⭐⭐⭐ 5 Stars - Exceptional &amp; Prompt Handover</option>
                        <option value={4}>⭐⭐⭐⭐ 4 Stars - Very Good Experience</option>
                        <option value={3}>⭐⭐⭐ 3 Stars - Average Transaction</option>
                        <option value={2}>⭐⭐ 2 Stars - Below Average</option>
                        <option value={1}>⭐ 1 Star - Poor Experience</option>
                    </select>
                </div>
            </Modal>

            <Footer />
        </>
    );
}

