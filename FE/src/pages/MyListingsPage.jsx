import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { formatCurrency, resolveImagePath } from '../utils/helpers';

export default function MyListingsPage() {
    const { user, products, updateProductPrice, deleteProduct } = useApp();
    const [editTarget, setEditTarget] = useState(null);
    const [editPrice, setEditPrice] = useState('');
    const [deleteTarget, setDeleteTarget] = useState(null);

    const sellerProducts = useMemo(() => {
        if (!user) return products;
        return products.filter((p) => p.sellerId === user.id || p.sellerName === user.name);
    }, [products, user]);

    const handleEditOpen = (product) => {
        setEditTarget(product);
        setEditPrice(String(product.price));
    };

    const handleSavePrice = () => {
        if (!editTarget) return;
        const parsed = Number(editPrice);
        if (parsed > 0) {
            updateProductPrice(editTarget.id, parsed);
            setEditTarget(null);
        }
    };

    const handleConfirmDelete = () => {
        if (!deleteTarget) return;
        deleteProduct(deleteTarget.id);
        setDeleteTarget(null);
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--secondary-blue)', color: 'var(--neutral-white)', padding: '2rem 0' }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', color: 'var(--neutral-white)' }}>📦 My Product Listings</h1>
                        <p style={{ color: '#EBF2FF' }}>Manage your published listings, edit prices, or remove items</p>
                    </div>
                    <Link to="/create-listing" className="btn btn-accent">
                        ➕ Create New Listing
                    </Link>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div className="grid grid-cols-4" id="my-listings-grid">
                        {sellerProducts.length === 0 ? (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                <h3>No active listings found</h3>
                                <p style={{ color: 'var(--neutral-text-muted)', marginBottom: '1.5rem' }}>
                                    Create a listing to start selling to campus peers.
                                </p>
                                <Link to="/create-listing" className="btn btn-accent">
                                    Create New Listing
                                </Link>
                            </div>
                        ) : (
                            sellerProducts.map((p) => {
                                const isSoldOut = p.stock !== undefined && p.stock <= 0;
                                return (
                                    <div key={p.id} className="card product-card">
                                        <div className="product-img-wrap">
                                            <span className={`badge-tag ${p.listingType === 'bidding' ? 'badge-bidding' : 'badge-fixed'}`}>
                                                {p.listingType === 'bidding' ? '🔨 Auction' : '🏷️ Fixed'}
                                            </span>
                                            <img
                                                src={resolveImagePath(p.image)}
                                                alt={p.name}
                                                loading="lazy"
                                                onError={(e) => {
                                                    e.currentTarget.src = '/assets/images/campus-fallback.jpg';
                                                }}
                                            />
                                        </div>
                                        <div className="product-content">
                                            <span className="product-category">{p.category}</span>
                                            <h3 className="product-title">{p.name}</h3>
                                            <div className="product-price-wrap">
                                                <div className="product-price">{formatCurrency(p.price)}</div>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)' }}>
                                                    Condition: {p.condition}
                                                </span>
                                            </div>
                                            <div style={{ fontSize: '0.85rem', marginTop: '0.5rem', textAlign: 'center' }}>
                                                {isSoldOut ? (
                                                    <span style={{ color: 'var(--danger-red)', fontWeight: 'bold' }}>Sold Out</span>
                                                ) : (
                                                    `${p.stock !== undefined ? p.stock : 1} in stock`
                                                )}
                                            </div>
                                            <div className="product-actions" style={{ marginTop: '1rem' }}>
                                                <button
                                                    type="button"
                                                    onClick={() => handleEditOpen(p)}
                                                    className="btn btn-outline btn-sm btn-block"
                                                >
                                                    ✏️ Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setDeleteTarget(p)}
                                                    className="btn btn-outline btn-sm"
                                                    style={{ color: 'var(--danger-red)', borderColor: 'var(--danger-red)' }}
                                                >
                                                    🗑️
                                                </button>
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
                isOpen={Boolean(editTarget)}
                onClose={() => setEditTarget(null)}
                title="✏️ Edit Listing Price"
                footer={
                    <>
                        <button type="button" onClick={() => setEditTarget(null)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="button" onClick={handleSavePrice} className="btn btn-primary">
                            Save Price
                        </button>
                    </>
                }
            >
                <div className="form-group">
                    <label className="form-label">New Price (₹) for {editTarget?.name}</label>
                    <input
                        type="number"
                        className="form-control"
                        min={1}
                        value={editPrice}
                        onChange={(e) => setEditPrice(e.target.value)}
                    />
                </div>
            </Modal>

            <Modal
                isOpen={Boolean(deleteTarget)}
                onClose={() => setDeleteTarget(null)}
                title="🗑️ Delete Listing"
                footer={
                    <>
                        <button type="button" onClick={() => setDeleteTarget(null)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="button" onClick={handleConfirmDelete} className="btn btn-accent">
                            Delete Listing
                        </button>
                    </>
                }
            >
                <p style={{ color: 'var(--neutral-text-muted)' }}>
                    Are you sure you want to delete <strong>{deleteTarget?.name}</strong> from the marketplace?
                </p>
            </Modal>

            <Footer />
        </>
    );
}

