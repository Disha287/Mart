import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatCurrency, resolveImagePath } from '../utils/helpers';
import StarRating from './StarRating';

export default function ProductCard({
    product,
    showWishlistButton = true,
    showRating = true,
    showSeller = true,
    showAddToCart = true
}) {
    const { wishlist, toggleWishlist, addToCart } = useApp();
    const isWishlist = wishlist.includes(product.id);
    const isBidding = product.listingType === 'bidding';
    const stock = product.stock !== undefined ? product.stock : 1;

    return (
        <div className="card product-card">
            <div className="product-img-wrap">
                <span className={`badge-tag ${isBidding ? 'badge-bidding' : 'badge-fixed'}`}>
                    {isBidding ? '🔨 Auction' : '🏷️ Fixed'}
                </span>
                {showWishlistButton && (
                    <button
                        type="button"
                        className={`wishlist-btn-toggle ${isWishlist ? 'active' : ''}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(product.id);
                        }}
                    >
                        {isWishlist ? '❤️' : '🤍'}
                    </button>
                )}
                <img
                    src={resolveImagePath(product.image)}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => {
                        e.currentTarget.src = '/assets/images/campus-fallback.jpg';
                    }}
                />
            </div>

            <div className="product-content">
                <span className="product-category">{product.category}</span>
                <h3 className="product-title">{product.name}</h3>

                <div className="product-meta">
                    <span>
                        Condition: <strong>{product.condition}</strong>
                    </span>
                    {showRating && <StarRating rating={product.rating || 4.8} />}
                </div>

                <div className="product-price-wrap">
                    <div className="product-price">{formatCurrency(product.price)}</div>
                    <div style={{ textAlign: 'right' }}>
                        {showSeller && (
                            <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', display: 'block' }}>
                                By {product.sellerName}
                            </span>
                        )}
                        <span style={{ fontSize: '0.75rem', color: 'var(--accent-dark)', fontWeight: 700 }}>
                            {stock} Left in Stock
                        </span>
                    </div>
                </div>

                <div className="product-actions">
                    <Link to={`/product?id=${product.id}`} className="btn btn-outline btn-sm btn-block">
                        View Details
                    </Link>
                    {showAddToCart && (
                        <button
                            type="button"
                            onClick={() => addToCart(product.id)}
                            className="btn btn-accent btn-sm"
                        >
                            Add to Cart
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

