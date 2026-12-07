import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import StarRating from '../components/StarRating';
import { useApp } from '../context/AppContext';
import { buildWhatsAppLink, calculateTrustScore, formatCurrency, resolveImagePath } from '../utils/helpers';

export default function ProductDetailPage() {
    const {
        products,
        wishlist,
        toggleWishlist,
        addToCart,
        placeDirectOrder,
        placeBid,
        submitOffer,
        resetDatabase
    } = useApp();
    const [searchParams] = useSearchParams();
    const { id: paramId } = useParams();
    const navigate = useNavigate();

    const prodId = useMemo(() => {
        const qId = searchParams.get('id') || paramId;
        if (qId && qId !== 'undefined' && qId !== 'null') return qId;
        return localStorage.getItem('current_product_id');
    }, [paramId, searchParams]);

    const currentProduct = useMemo(
        () => products.find((p) => p.id === prodId) || null,
        [prodId, products]
    );

    useEffect(() => {
        if (currentProduct) {
            localStorage.setItem('current_product_id', currentProduct.id);
        }
    }, [currentProduct]);

    const [bidModalOpen, setBidModalOpen] = useState(false);
    const [bidAmount, setBidAmount] = useState('');
    const [offerModalOpen, setOfferModalOpen] = useState(false);
    const [offerAmount, setOfferAmount] = useState('');
    const [orderSuccessInfo, setOrderSuccessInfo] = useState(null);

    const recommendations = useMemo(() => {
        if (!currentProduct) return [];
        const sameCat = products.filter(
            (p) => p.category === currentProduct.category && p.id !== currentProduct.id && (p.stock === undefined || p.stock > 0)
        );
        if (sameCat.length >= 4) return sameCat.slice(0, 4);
        const others = products.filter(
            (p) => p.category !== currentProduct.category && p.id !== currentProduct.id && (p.stock === undefined || p.stock > 0)
        );
        return [...sameCat, ...others].slice(0, 4);
    }, [currentProduct, products]);

    const handleBuyNow = () => {
        if (!currentProduct) return;
        const order = placeDirectOrder(currentProduct);
        if (!order) {
            setTimeout(() => navigate('/login'), 1200);
            return;
        }
        const waMsg = `Hi ${currentProduct.sellerName}, I placed an order for "${currentProduct.name}" on CampusKart (Order ID: #${order.id}, Price: ${formatCurrency(currentProduct.price)}). I'd like to coordinate payment and pickup!`;
        const waUrl = buildWhatsAppLink(currentProduct.sellerPhone || '9123456789', waMsg);
        window.open(waUrl, '_blank');
        setOrderSuccessInfo({ order, waUrl, sellerName: currentProduct.sellerName });
    };

    const handleBidSubmit = () => {
        if (!currentProduct) return;
        const res = placeBid(currentProduct.id, Number(bidAmount));
        if (res.requireLogin) {
            setTimeout(() => navigate('/login'), 1200);
            return;
        }
        if (res.ok) {
            setBidAmount('');
            setBidModalOpen(false);
        }
    };

    const handleOfferSubmit = () => {
        if (!currentProduct) return;
        const res = submitOffer(currentProduct.id, Number(offerAmount));
        if (res.requireLogin) {
            setTimeout(() => navigate('/login'), 1200);
            return;
        }
        if (res.ok) {
            setOfferAmount('');
            setOfferModalOpen(false);
        }
    };

    const isWishlist = currentProduct ? wishlist.includes(currentProduct.id) : false;

    return (
        <>
            <Navbar />

            <main className="section">
                <div className="container" id="product-detail-container">
                    {!prodId || prodId === 'undefined' || prodId === 'null' ? (
                        <div style={{ textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>⚠️</div>
                            <h2>Product Link Broken</h2>
                            <p style={{ color: 'var(--neutral-text-muted)', margin: '1rem 0' }}>
                                The link you clicked is missing a valid product ID. Your browser&apos;s local product cache may be corrupted or outdated.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem' }}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        resetDatabase();
                                        navigate('/marketplace');
                                    }}
                                    className="btn btn-accent"
                                >
                                    Fix Database (Reset)
                                </button>
                                <Link to="/marketplace" className="btn btn-primary">
                                    Back to Marketplace
                                </Link>
                            </div>
                        </div>
                    ) : !currentProduct ? (
                        <div style={{ textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                            <h2>Product Not Found</h2>
                            <p style={{ color: 'var(--neutral-text-muted)', margin: '1rem 0' }}>
                                The requested product (ID: <strong>{prodId}</strong>) could not be found.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem' }}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        resetDatabase();
                                        navigate('/marketplace');
                                    }}
                                    className="btn btn-accent"
                                >
                                    Fix Database (Reset)
                                </button>
                                <Link to="/marketplace" className="btn btn-primary">
                                    Back to Marketplace
                                </Link>
                            </div>
                        </div>
                    ) : (
                        (() => {
                            const trustScore =
                                currentProduct.trustScore || calculateTrustScore(currentProduct.sellerRating || 4.8, 10);
                            const defaultMsg = `Hi, I found your listing "${currentProduct.name}" on CampusKart and I'm interested in buying it for ${formatCurrency(currentProduct.price)}. Is it still available?`;
                            const whatsappUrl = buildWhatsAppLink(currentProduct.sellerPhone || '9123456789', defaultMsg);
                            const bids = currentProduct.bids || [];
                            const highestBid = currentProduct.currentBid || currentProduct.price;

                            return (
                                <div className="grid grid-cols-2 responsive-layout" style={{ gap: '3rem' }}>
                                    <div>
                                        <div className="card" style={{ overflow: 'hidden', marginBottom: '1rem' }}>
                                            <img
                                                src={resolveImagePath(currentProduct.image)}
                                                alt={currentProduct.name}
                                                style={{ width: '100%', height: '420px', objectFit: 'cover' }}
                                                onError={(e) => {
                                                    e.currentTarget.src = '/assets/images/campus-fallback.jpg';
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                                            <span
                                                className={`badge-tag ${currentProduct.listingType === 'bidding' ? 'badge-bidding' : 'badge-fixed'}`}
                                                style={{ position: 'static' }}
                                            >
                                                {currentProduct.listingType === 'bidding' ? '🔨 Auction Listing' : '🏷️ Fixed Price'}
                                            </span>
                                            <span className="badge-tag badge-condition" style={{ position: 'static' }}>
                                                {currentProduct.condition}
                                            </span>
                                            <span
                                                className="badge-tag"
                                                style={{ position: 'static', background: 'var(--accent-dark)', color: 'white' }}
                                            >
                                                {currentProduct.stock !== undefined ? currentProduct.stock : 1} Left in Stock
                                            </span>
                                            <span style={{ fontSize: '0.85rem', color: 'var(--secondary-blue)', fontWeight: 600 }}>
                                                {currentProduct.category}
                                            </span>
                                        </div>

                                        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{currentProduct.name}</h1>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                            <div
                                                style={{
                                                    fontSize: '2.25rem',
                                                    fontWeight: 800,
                                                    color: 'var(--primary-charcoal)',
                                                    fontFamily: 'var(--font-heading)'
                                                }}
                                            >
                                                {formatCurrency(currentProduct.price)}
                                            </div>
                                            {currentProduct.originalPrice && (
                                                <span style={{ textDecoration: 'line-through', color: 'var(--neutral-text-muted)', fontSize: '1.1rem' }}>
                                                    {formatCurrency(currentProduct.originalPrice)}
                                                </span>
                                            )}
                                        </div>

                                        <div
                                            className="card"
                                            style={{
                                                padding: '1rem 1.25rem',
                                                background: 'var(--neutral-bg)',
                                                marginBottom: '1.5rem',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between'
                                            }}
                                        >
                                            <div>
                                                <div style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)' }}>Listed By</div>
                                                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--neutral-text-heading)' }}>
                                                    👤 {currentProduct.sellerName}
                                                </div>
                                                <div style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)' }}>
                                                    📍 {currentProduct.location}
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div className="trust-badge">🛡️ Trust Score: {trustScore}/100</div>
                                                <div style={{ marginTop: '4px' }}>
                                                    <StarRating rating={currentProduct.sellerRating || 4.8} />
                                                </div>
                                            </div>
                                        </div>

                                        <div style={{ marginBottom: '1.5rem' }}>
                                            <h4 style={{ marginBottom: '0.5rem' }}>Description</h4>
                                            <p style={{ color: 'var(--neutral-text-muted)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                                                {currentProduct.description}
                                            </p>
                                        </div>

                                        {currentProduct.listingType === 'bidding' && (
                                            <div
                                                style={{
                                                    background: 'var(--accent-orange-light)',
                                                    border: '1px solid var(--accent-orange)',
                                                    padding: '1.25rem',
                                                    borderRadius: 'var(--radius-md)',
                                                    margin: '1.5rem 0'
                                                }}
                                            >
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                                    <div>
                                                        <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 700, color: 'var(--accent-orange)' }}>
                                                            Auction Mode
                                                        </span>
                                                        <h4 style={{ fontSize: '1.2rem' }}>Highest Bid: {formatCurrency(highestBid)}</h4>
                                                    </div>
                                                    <button type="button" onClick={() => setBidModalOpen(true)} className="btn btn-accent btn-sm">
                                                        🔨 Place Bid
                                                    </button>
                                                </div>
                                                <div
                                                    style={{
                                                        maxHeight: '120px',
                                                        overflowY: 'auto',
                                                        background: 'var(--neutral-white)',
                                                        padding: '0.75rem',
                                                        borderRadius: 'var(--radius-sm)'
                                                    }}
                                                >
                                                    <h5 style={{ fontSize: '0.85rem', marginBottom: '0.35rem' }}>Recent Bids ({bids.length}):</h5>
                                                    {bids.length > 0 ? (
                                                        bids.map((b, i) => (
                                                            <div
                                                                key={i}
                                                                style={{
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'space-between',
                                                                    padding: '0.5rem 0',
                                                                    borderBottom: '1px dashed var(--neutral-border)',
                                                                    fontSize: '0.85rem'
                                                                }}
                                                            >
                                                                <span>
                                                                    👤 <strong>{b.bidderName}</strong>
                                                                </span>
                                                                <span style={{ fontWeight: 700, color: 'var(--accent-orange)' }}>
                                                                    {formatCurrency(b.amount)}
                                                                </span>
                                                            </div>
                                                        ))
                                                    ) : (
                                                        <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>
                                                            No bids placed yet. Be the first to bid!
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                <button type="button" onClick={handleBuyNow} className="btn btn-accent btn-lg" style={{ flex: 2 }}>
                                                    ⚡ Buy Now
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => addToCart(currentProduct.id)}
                                                    className="btn btn-primary btn-lg"
                                                    style={{ flex: 2 }}
                                                >
                                                    Add to Cart
                                                </button>
                                            </div>

                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                <a
                                                    href={whatsappUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-dark"
                                                    style={{ flex: 2, backgroundColor: '#25D366', color: 'white' }}
                                                >
                                                    💬 Contact Seller on WhatsApp
                                                </a>
                                                <button type="button" onClick={() => setOfferModalOpen(true)} className="btn btn-outline" style={{ flex: 1.5 }}>
                                                    🏷️ Make Offer
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => toggleWishlist(currentProduct.id)}
                                                    className="btn btn-outline"
                                                    style={{ flex: 0.5 }}
                                                    title="Wishlist"
                                                >
                                                    {isWishlist ? '❤️' : '🤍'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })()
                    )}
                </div>

                {currentProduct && (
                    <div className="container" style={{ marginTop: '4rem' }}>
                        <div className="section-title-wrap" style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                            <h3 className="section-title" style={{ fontSize: '1.5rem', marginBottom: 0 }}>
                                Recommended For You
                            </h3>
                        </div>
                        <div className="grid grid-cols-4" id="recommendations-container">
                            {recommendations.length === 0 ? (
                                <p style={{ color: 'var(--neutral-text-muted)', gridColumn: 'span 4' }}>
                                    No recommendations available.
                                </p>
                            ) : (
                                recommendations.map((p) => (
                                    <ProductCard key={p.id} product={p} showRating={false} showSeller={false} showAddToCart={false} />
                                ))
                            )}
                        </div>
                    </div>
                )}
            </main>

            <Modal
                isOpen={bidModalOpen}
                onClose={() => setBidModalOpen(false)}
                title="🔨 Place Your Auction Bid"
                footer={
                    <>
                        <button type="button" onClick={() => setBidModalOpen(false)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="button" onClick={handleBidSubmit} className="btn btn-accent">
                            Submit Bid
                        </button>
                    </>
                }
            >
                <div className="form-group">
                    <label className="form-label">Enter Bid Amount (₹)</label>
                    <input
                        type="number"
                        id="modal-bid-amount"
                        className="form-control"
                        placeholder="Enter higher amount than current bid"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                    />
                    <small style={{ color: 'var(--neutral-text-muted)', marginTop: '4px', display: 'block' }}>
                        Your bid will be recorded and visible to the seller in real-time.
                    </small>
                </div>
            </Modal>

            <Modal
                isOpen={offerModalOpen}
                onClose={() => setOfferModalOpen(false)}
                title="🏷️ Make Price Offer"
                footer={
                    <>
                        <button type="button" onClick={() => setOfferModalOpen(false)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="button" onClick={handleOfferSubmit} className="btn btn-primary">
                            Send Offer to Seller
                        </button>
                    </>
                }
            >
                <div className="form-group">
                    <label className="form-label">Proposed Offer Amount (₹)</label>
                    <input
                        type="number"
                        id="modal-offer-amount"
                        className="form-control"
                        placeholder="Enter your proposed price"
                        value={offerAmount}
                        onChange={(e) => setOfferAmount(e.target.value)}
                    />
                    <small style={{ color: 'var(--neutral-text-muted)', marginTop: '4px', display: 'block' }}>
                        Seller can review, accept, or reject your offer in their dashboard.
                    </small>
                </div>
            </Modal>

            <Modal isOpen={Boolean(orderSuccessInfo)} onClose={() => setOrderSuccessInfo(null)} title="Order Confirmation">
                {orderSuccessInfo && (
                    <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🎉</div>
                        <h3 style={{ color: 'var(--success-green)', marginBottom: '0.5rem' }}>
                            Order Confirmed &amp; Contacted!
                        </h3>
                        <p style={{ fontSize: '0.95rem', color: 'var(--neutral-text-muted)', marginBottom: '1.5rem' }}>
                            Order ID: <strong>#{orderSuccessInfo.order.id}</strong>
                            <br />
                            WhatsApp contact initiated with seller <strong>{orderSuccessInfo.sellerName}</strong>.
                        </p>
                        <a
                            href={orderSuccessInfo.waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-accent btn-block btn-lg"
                            style={{ backgroundColor: '#25D366', color: 'white' }}
                        >
                            💬 Open WhatsApp Chat Again
                        </a>
                        <Link to="/orders" className="btn btn-outline btn-block" style={{ marginTop: '0.75rem' }}>
                            View My Orders
                        </Link>
                    </div>
                )}
            </Modal>

            <Footer />
        </>
    );
}

