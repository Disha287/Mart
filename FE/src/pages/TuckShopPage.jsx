import React, { useMemo, useState } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { formatCurrency, resolveImagePath } from '../utils/helpers';

const FALLBACK_IMAGE = '/assets/images/campus-fallback.jpg';

const TUCK_CATEGORIES = [
    { key: 'all', label: 'All Items' },
    { key: 'Notebooks', label: 'Notebooks' },
    { key: 'Pens', label: 'Pens' },
    { key: 'Practical Sheets', label: 'Practical Sheets' },
    { key: 'Highlighters', label: 'Highlighters' },
    { key: 'Files', label: 'Lab Files' }
];

function matchesTuckItemFilter(item, activeCat, query) {
    if (activeCat !== 'all' && item.category !== activeCat) return false;
    if (!query) return true;
    return (
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );
}

export default function TuckShopPage() {
    const { tuckShop, addToCart } = useApp();
    const [activeCat, setActiveCat] = useState('all');
    const [search, setSearch] = useState('');

    const filteredItems = useMemo(() => {
        const query = search.toLowerCase().trim();
        return tuckShop.filter((item) => matchesTuckItemFilter(item, activeCat, query));
    }, [activeCat, search, tuckShop]);

    return (
        <>
            <Navbar />

            <div style={{ background: 'linear-gradient(135deg, #172554 0%, #3B5CCC 100%)', color: 'var(--neutral-white)', padding: '4rem 0 5rem 0', textAlign: 'center' }}>
                <div className="container">
                    <span
                        style={{
                            background: 'rgba(37, 211, 102, 0.15)',
                            border: '1px solid #25D366',
                            color: '#4ADE80',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            padding: '4px 12px',
                            borderRadius: '20px',
                            display: 'inline-block',
                            marginBottom: '1.25rem'
                        }}
                    >
                        🟢 Direct WhatsApp Desk Active (Ground Floor Hub)
                    </span>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--neutral-white)', marginBottom: '0.75rem' }}>
                        ✏️ Campus Tuck Shop
                    </h1>
                    <p style={{ color: '#E2E8F0', fontSize: '1rem', maxWidth: '600px', margin: '0 auto 2rem auto', lineHeight: 1.6 }}>
                        Official stationery, practical sheets, lab record folders, printing services &amp; exam essential supplies.
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a
                            href="https://wa.me/919876543210"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-dark"
                            style={{ backgroundColor: '#25D366', color: 'white', border: 'none' }}
                        >
                            💬 Connect on WhatsApp
                        </a>
                        <a
                            href="https://wa.me/919123456789?text=Hi%20Tuck%20Shop,%20I%20would%20like%20to%20request%20document%20printing."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline"
                            style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.1)' }}
                        >
                            📄 Request Document Printing
                        </a>
                    </div>
                </div>
            </div>

            <main className="section" style={{ paddingTop: 0 }}>
                <div className="container">
                    <div
                        style={{
                            background: 'white',
                            border: '1px solid #E2E8F0',
                            borderLeft: '4px solid #25D366',
                            borderRadius: '8px',
                            padding: '1.5rem',
                            marginTop: '-2.5rem',
                            marginBottom: '1.25rem',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '1.25rem',
                            position: 'relative',
                            zIndex: 10
                        }}
                    >
                        <div
                            style={{
                                background: '#F1F5F9',
                                width: '54px',
                                height: '54px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem',
                                flexShrink: 0
                            }}
                        >
                            💬
                        </div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                                <h3 style={{ fontSize: '1.15rem', margin: 0, color: '#1E293B', fontWeight: 700 }}>
                                    Direct WhatsApp Store Support
                                </h3>
                                <span style={{ background: '#DCFCE7', color: '#166534', fontSize: '0.75rem', fontWeight: 700, padding: '3px 10px', borderRadius: '12px' }}>
                                    Online Now
                                </span>
                            </div>
                            <p style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                                Need custom stationery, instant photocopy/printout delivery, or lab sets? Chat directly with the Tuck Shop in-charge on +91 91234 56789.
                            </p>
                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                                <a href="https://wa.me/919123456789" target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-sm" style={{ backgroundColor: '#25D366', color: 'white', border: 'none' }}>
                                    💬 Chat on WhatsApp
                                </a>
                                <a
                                    href="https://wa.me/919123456789?text=Hi%20Tuck%20Shop,%20I%20have%20a%20bulk%20stationery%20inquiry."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-outline btn-sm"
                                    style={{ borderColor: '#3B82F6', color: '#3B82F6' }}
                                >
                                    📦 Bulk Inquiry
                                </a>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, maxWidth: '400px' }}>
                            <input
                                type="text"
                                id="tuck-search"
                                aria-label="Search tuck shop items"
                                className="form-control"
                                placeholder="Search notebooks, pens, lab files..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }} id="tuck-category-pills">
                            {TUCK_CATEGORIES.map((c) => (
                                <button
                                    key={c.key}
                                    type="button"
                                    aria-pressed={activeCat === c.key}
                                    className={`btn btn-sm pill-btn ${activeCat === c.key ? 'btn-primary active' : 'btn-outline'}`}
                                    onClick={() => setActiveCat(c.key)}
                                >
                                    {c.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-3" id="tuck-items-grid">
                        {filteredItems.length === 0 ? (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>✏️</div>
                                <h3>No Tuck Shop items found</h3>
                                <p style={{ color: 'var(--neutral-text-muted)' }}>
                                    Try selecting another category or clear search query.
                                </p>
                            </div>
                        ) : (
                            filteredItems.map((item) => (
                                <div key={item.id} className="card product-card">
                                    <div className="product-img-wrap">
                                        <span className="badge-tag badge-fixed">Tuck Shop Essential</span>
                                        <img
                                            src={resolveImagePath(item.image)}
                                            alt={item.name}
                                            loading="lazy"
                                            onError={(e) => {
                                                e.currentTarget.src = FALLBACK_IMAGE;
                                            }}
                                        />
                                    </div>
                                    <div className="product-content">
                                        <span className="product-category">{item.category}</span>
                                        <h3 className="product-title">{item.name}</h3>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', marginBottom: '0.75rem' }}>
                                            {item.description}
                                        </p>
                                        <div className="product-price-wrap">
                                            <div className="product-price">{formatCurrency(item.price)}</div>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--success-green)', fontWeight: 600 }}>
                                                In Stock ({item.stock})
                                            </span>
                                        </div>
                                        <div className="product-actions" style={{ marginTop: '1rem' }}>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    addToCart(
                                                        {
                                                            productId: item.id,
                                                            isTuck: true,
                                                            name: item.name,
                                                            price: item.price,
                                                            image: item.image
                                                        },
                                                        `Added ${item.name} to Shopping Cart!`
                                                    )
                                                }
                                                className="btn btn-accent btn-block btn-sm"
                                            >
                                                Add to Shopping Cart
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

