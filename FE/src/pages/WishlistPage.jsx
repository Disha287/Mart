import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { formatCurrency, resolveImagePath } from '../utils/helpers';

const FALLBACK_IMAGE = '/assets/images/campus-fallback.jpg';

function getRemainingStock(stock) {
    return stock !== undefined ? stock : 1;
}

export default function WishlistPage() {
    const { wishlist, products, toggleWishlist, moveWishlistToCart } = useApp();

    const wishlistProducts = useMemo(
        () => products.filter((p) => wishlist.includes(p.id) && (p.stock === undefined || p.stock > 0)),
        [products, wishlist]
    );

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--primary-charcoal)', color: 'var(--neutral-white)', padding: '2rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2rem', color: 'var(--neutral-white)' }}>❤️ My Wishlist</h1>
                    <p style={{ color: '#94A3B8' }}>Saved campus product listings</p>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div className="grid grid-cols-4" id="wishlist-grid">
                        {wishlistProducts.length === 0 ? (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                <div aria-hidden="true" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>❤️</div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No saved items yet</h3>
                                <p style={{ color: 'var(--neutral-text-muted)', marginBottom: '1.5rem' }}>
                                    Save your favorite campus listings to view or buy later.
                                </p>
                                <Link to="/marketplace" className="btn btn-primary">
                                    Browse Marketplace
                                </Link>
                            </div>
                        ) : (
                            wishlistProducts.map((p) => (
                                <div key={p.id} className="card product-card">
                                    <div className="product-img-wrap">
                                        <span className={`badge-tag ${p.listingType === 'bidding' ? 'badge-bidding' : 'badge-fixed'}`}>
                                            {p.listingType === 'bidding' ? '🔨 Auction' : '🏷️ Fixed'}
                                        </span>
                                        <button
                                            type="button"
                                            aria-label={`Remove ${p.name} from wishlist`}
                                            className="wishlist-btn-toggle active"
                                            onClick={() => toggleWishlist(p.id)}
                                        >
                                            ❤️
                                        </button>
                                        <img
                                            src={resolveImagePath(p.image)}
                                            alt={p.name}
                                            loading="lazy"
                                            onError={(e) => {
                                                e.currentTarget.src = FALLBACK_IMAGE;
                                            }}
                                        />
                                    </div>
                                    <div className="product-content">
                                        <span className="product-category">{p.category}</span>
                                        <h3 className="product-title">{p.name}</h3>
                                        <div className="product-price-wrap">
                                            <div className="product-price">{formatCurrency(p.price)}</div>
                                            <div style={{ textAlign: 'right' }}>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', display: 'block' }}>
                                                    By {p.sellerName}
                                                </span>
                                                <span style={{ fontSize: '0.75rem', color: 'var(--accent-dark)', fontWeight: 700 }}>
                                                    {getRemainingStock(p.stock)} Left
                                                </span>
                                            </div>
                                        </div>
                                        <div className="product-actions" style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                type="button"
                                                onClick={() => moveWishlistToCart(p.id)}
                                                className="btn btn-accent btn-sm"
                                                style={{ flex: 2 }}
                                            >
                                                Move to Cart
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => toggleWishlist(p.id)}
                                                className="btn btn-outline btn-sm"
                                                style={{ flex: 1, borderColor: 'var(--danger-red)', color: 'var(--danger-red)' }}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

