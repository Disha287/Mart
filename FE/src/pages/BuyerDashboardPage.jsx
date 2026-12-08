import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import '../styles/buyer-dashboard.css';
import { resolveImagePath } from '../utils/helpers';

export default function BuyerDashboardPage() {
    const { user, orders, wishlist, cartCount, products, logoutUser } = useApp();
    const [activeTab, setActiveTab] = useState('offers');
    const navigate = useNavigate();

    const firstName = user ? (user.name || 'Student').split(' ')[0].toUpperCase() : 'STUDENT';
    const collegeText = (user?.college || 'CHITKARA UNIVERSITY').toUpperCase();
    const emailText = user?.email ? user.email.toLowerCase() : 'logged in as student';

    const buyerOffers = useMemo(() => {
        const list = [];
        products.forEach((p) => {
            if (p.offers && p.offers.length > 0) {
                p.offers.forEach((of) => {
                    const matches =
                        !user ||
                        user.role === 'buyer' ||
                        of.buyerId === user?.id ||
                        of.buyerName === user?.name ||
                        of.buyerId === 'usr_buyer_1';
                    if (matches) {
                        list.push({
                            ...of,
                            productId: p.id,
                            productName: p.name,
                            productImage: p.image,
                            originalPrice: p.price,
                            sellerName: p.sellerName || 'Campus Seller',
                            location: p.location || 'Hostel Block'
                        });
                    }
                });
            }
        });
        return list;
    }, [products, user]);

    const wishlistProducts = useMemo(
        () => products.filter((p) => wishlist.includes(p.id)),
        [products, wishlist]
    );

    const dashboardPath = user?.role === 'seller' ? '/seller-dashboard' : '/buyer-dashboard';

    return (
        <div className="buyer-dashboard-page">
            <header className="editorial-nav" id="main-nav" role="banner" style={{ position: 'sticky', background: 'rgba(36, 26, 18, 0.96)' }}>
                <Link to="/" className="logo nav-brand" aria-label="Campus Mart Home">
                    CAMPUS MART<span className="brand-red">.</span>
                </Link>

                <nav aria-label="Main Navigation">
                    <ul className="nav-links">
                        <li><Link to="/marketplace" className="nav-link">MARKETPLACE</Link></li>
                        <li><Link to="/offers?view=buyer" className="nav-link">MY OFFERS</Link></li>
                        <li><Link to="/orders" className="nav-link">MY ORDERS</Link></li>
                        <li><Link to="/wishlist" className="nav-link">WISHLIST</Link></li>
                        <li><Link to="/cart" className="nav-link">CART</Link></li>
                    </ul>
                </nav>

                <div className="nav-actions">
                    <Link to="/cart" className="btn-editorial btn-editorial-outline" aria-label="Cart">
                        CART{' '}
                        {cartCount > 0 && (
                            <span id="nav-cart-badge" style={{ color: 'var(--accent-red)', marginLeft: '4px' }}>
                                ({cartCount})
                            </span>
                        )}
                    </Link>
                    <Link to="/marketplace" className="btn-editorial btn-editorial-primary">
                        BROWSE ITEMS // →
                    </Link>
                    <div id="nav-user-btn">
                        {user ? (
                            <div className="nav-account-lockup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Link
                                    to={dashboardPath}
                                    className="nav-account-badge"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        background: 'rgba(255, 253, 248, 0.15)',
                                        border: '1.5px solid var(--accent-red, #ef493c)',
                                        color: '#ffffff',
                                        padding: '0.5rem 1rem',
                                        fontFamily: "var(--font-mono, 'Martian Mono', monospace)",
                                        fontSize: '11px',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    <span style={{ color: 'var(--accent-red, #ef493c)', fontSize: '10px' }}>●</span>
                                    <span>{firstName}</span>
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => {
                                        logoutUser();
                                        setTimeout(() => navigate('/login'), 600);
                                    }}
                                    style={{
                                        background: 'var(--ink-primary, #171717)',
                                        border: '1.5px solid rgba(255, 253, 248, 0.35)',
                                        color: '#ffffff',
                                        padding: '0.5rem 0.8rem',
                                        fontFamily: "var(--font-mono, 'Martian Mono', monospace)",
                                        fontSize: '10px',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        cursor: 'pointer'
                                    }}
                                >
                                    LOGOUT
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="btn-editorial btn-editorial-outline">
                                LOGIN
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            <section className="dashboard-header-strip">
                <div className="dashboard-header-inner">
                    <div className="dashboard-user-meta">
                        <div className="dashboard-submeta">
                            <span>STUDENT BUYER PORTAL</span>
                            <span>•</span>
                            <span className="dashboard-status-pill font-mono">VERIFIED STUDENT ACCOUNT</span>
                        </div>
                        <h1 className="dashboard-title" id="buyer-welcome-title">
                            {user ? (
                                <>
                                    WELCOME BACK, {firstName}
                                    <span>!</span>
                                </>
                            ) : (
                                <>
                                    BUYER DESK // OVERVIEW<span>.</span>
                                </>
                            )}
                        </h1>
                        <div className="dashboard-submeta" style={{ marginTop: '0.25rem' }}>
                            <span id="buyer-college-desc">{collegeText}</span>
                            <span>•</span>
                            <span id="buyer-email-display" style={{ color: 'var(--accent-red)' }}>
                                {emailText}
                            </span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <Link to="/marketplace" className="btn-editorial btn-editorial-primary">
                            CATALOGUE // +
                        </Link>
                        <Link to="/offers?view=buyer" className="btn-editorial btn-editorial-outline">
                            MANAGE OFFERS
                        </Link>
                    </div>
                </div>
            </section>

            <main className="dashboard-content-container">
                <div className="kpi-metrics-grid">
                    <button type="button" className="kpi-metric-card" style={{ textAlign: 'left' }} onClick={() => setActiveTab('orders')}>
                        <div className="kpi-label">
                            <span>01 // ORDERS</span>
                            <span>📦</span>
                        </div>
                        <div className="kpi-num" id="buyer-stat-orders">{orders.length}</div>
                        <div className="kpi-sub">Active &amp; Completed Pickups</div>
                    </button>

                    <button type="button" className="kpi-metric-card" style={{ textAlign: 'left' }} onClick={() => setActiveTab('offers')}>
                        <div className="kpi-label">
                            <span>02 // OFFERS</span>
                            <span style={{ color: 'var(--accent-red)' }}>🏷️</span>
                        </div>
                        <div className="kpi-num" id="buyer-stat-offers" style={{ color: 'var(--accent-red)' }}>
                            {buyerOffers.length}
                        </div>
                        <div className="kpi-sub">Active Price Proposals</div>
                    </button>

                    <button type="button" className="kpi-metric-card" style={{ textAlign: 'left' }} onClick={() => setActiveTab('wishlist')}>
                        <div className="kpi-label">
                            <span>03 // WISHLIST</span>
                            <span>❤️</span>
                        </div>
                        <div className="kpi-num" id="buyer-stat-wishlist">{wishlist.length}</div>
                        <div className="kpi-sub">Saved Campus Finds</div>
                    </button>

                    <Link to="/cart" className="kpi-metric-card">
                        <div className="kpi-label">
                            <span>04 // CART</span>
                            <span>🛒</span>
                        </div>
                        <div className="kpi-num" id="buyer-stat-cart">{cartCount}</div>
                        <div className="kpi-sub">Items Ready For Checkout</div>
                    </Link>
                </div>

                <div className="dashboard-console">
                    <div className="console-tab-bar" role="tablist">
                        <button
                            type="button"
                            className={`console-tab-btn${activeTab === 'offers' ? ' active' : ''}`}
                            role="tab"
                            onClick={() => setActiveTab('offers')}
                        >
                            🏷️ NEGOTIATED OFFERS (<span>{buyerOffers.length}</span>)
                        </button>
                        <button
                            type="button"
                            className={`console-tab-btn${activeTab === 'orders' ? ' active' : ''}`}
                            role="tab"
                            onClick={() => setActiveTab('orders')}
                        >
                            📦 RECENT ORDERS (<span>{orders.length}</span>)
                        </button>
                        <button
                            type="button"
                            className={`console-tab-btn${activeTab === 'wishlist' ? ' active' : ''}`}
                            role="tab"
                            onClick={() => setActiveTab('wishlist')}
                        >
                            ❤️ SAVED WISHLIST (<span>{wishlist.length}</span>)
                        </button>
                        <button
                            type="button"
                            className={`console-tab-btn${activeTab === 'actions' ? ' active' : ''}`}
                            role="tab"
                            onClick={() => setActiveTab('actions')}
                        >
                            ⚡ QUICK ACTIONS
                        </button>
                    </div>

                    {activeTab === 'offers' && (
                        <div className="console-tab-pane" role="tabpanel">
                            <div className="console-panel-head">
                                <div>
                                    <h2 className="console-panel-title">NEGOTIATED PRICE PROPOSALS</h2>
                                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--ink-muted)' }}>
                                        SUBMITTED OFFERS AND PEER SELLER RESPONSES
                                    </span>
                                </div>
                                <Link to="/offers?view=buyer" className="btn-editorial btn-editorial-ink" style={{ fontSize: '10px', padding: '0.4rem 0.8rem' }}>
                                    OPEN ALL IN OFFERS DESK // →
                                </Link>
                            </div>

                            {buyerOffers.length === 0 ? (
                                <div style={{ padding: '2.5rem', textAlign: 'center', background: '#efe9dc', border: '1.5px solid var(--ink-primary)' }} className="font-mono">
                                    <p style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
                                        YOU HAVE NOT SUBMITTED ANY PRICE OFFERS YET.
                                    </p>
                                    <Link to="/marketplace" className="btn-editorial btn-editorial-primary">
                                        BROWSE ITEMS TO MAKE AN OFFER // →
                                    </Link>
                                </div>
                            ) : (
                                buyerOffers.map((of) => {
                                    let statusClass = 'status-pending';
                                    if (of.status === 'Accepted') statusClass = 'status-accepted';
                                    else if (of.status === 'Rejected') statusClass = 'status-rejected';

                                    const offered = Number(of.amount) || 0;
                                    const original = Number(of.originalPrice) || 0;

                                    return (
                                        <div key={of.offerId} className="editorial-row-card">
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '280px' }}>
                                                <div className="item-thumb-box">
                                                    <img
                                                        src={resolveImagePath(of.productImage)}
                                                        alt={of.productName}
                                                        onError={(e) => {
                                                            e.currentTarget.src = '/assets/images/products/unsplash_calculator.jpg';
                                                        }}
                                                    />
                                                </div>
                                                <div>
                                                    <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '2px' }}>
                                                        <Link to={`/product?id=${of.productId}`} style={{ color: 'inherit' }}>
                                                            {of.productName}
                                                        </Link>
                                                    </h4>
                                                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--ink-muted)' }}>
                                                        SELLER: <strong>{of.sellerName}</strong> • {of.location} • DATE: {of.date || 'OCT 2026'}
                                                    </span>
                                                </div>
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                                <div style={{ textAlign: 'right' }}>
                                                    <div className="font-mono" style={{ fontSize: '10px', color: 'var(--ink-muted)' }}>
                                                        YOUR PROPOSAL:
                                                    </div>
                                                    <div className="font-mono" style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--accent-red)' }}>
                                                        ₹{offered.toLocaleString('en-IN')}
                                                        {original > offered && (
                                                            <span style={{ fontSize: '0.75rem', textDecoration: 'line-through', color: 'var(--ink-muted)', fontWeight: 400, marginLeft: '4px' }}>
                                                                ₹{original.toLocaleString('en-IN')}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <span className={`status-pill ${statusClass}`}>{of.status || 'PENDING'}</span>
                                                <Link to="/offers?view=buyer" className="btn-editorial btn-editorial-ink" style={{ fontSize: '10px', padding: '0.4rem 0.8rem' }}>
                                                    DETAILS // →
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    )}

                    {activeTab === 'orders' && (
                        <div className="console-tab-pane" role="tabpanel">
                            <div className="console-panel-head">
                                <div>
                                    <h2 className="console-panel-title">CAMPUS ORDERS &amp; HANDOFFS</h2>
                                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--ink-muted)' }}>
                                        CONFIRMED PURCHASES AND DORM COLLECTION RECORDS
                                    </span>
                                </div>
                                <Link to="/orders" className="btn-editorial btn-editorial-ink" style={{ fontSize: '10px', padding: '0.4rem 0.8rem' }}>
                                    VIEW ALL ORDERS // →
                                </Link>
                            </div>

                            {orders.length === 0 ? (
                                <div style={{ padding: '2.5rem', textAlign: 'center', background: '#efe9dc', border: '1.5px solid var(--ink-primary)' }} className="font-mono">
                                    <p style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
                                        NO COMPLETED OR PENDING ORDERS REGISTERED YET.
                                    </p>
                                    <Link to="/marketplace" className="btn-editorial btn-editorial-primary">
                                        DISCOVER ITEMS ON CATALOGUE // →
                                    </Link>
                                </div>
                            ) : (
                                orders.map((o) => {
                                    const total = (Number(o.price) || 0) * (Number(o.quantity) || 1);
                                    return (
                                        <div key={o.id} className="editorial-row-card">
                                            <div>
                                                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '2px' }}>
                                                    {o.productName || 'Campus Essential'}
                                                </h4>
                                                <span className="font-mono" style={{ fontSize: '10px', color: 'var(--ink-muted)' }}>
                                                    ORDER #{o.id || 'CM-ORD-01'} • SELLER: <strong>{o.sellerName || 'Campus Peer'}</strong> • PICKUP READY
                                                </span>
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                                <div style={{ textAlign: 'right' }}>
                                                    <div className="font-mono" style={{ fontSize: '10px', color: 'var(--ink-muted)' }}>TOTAL:</div>
                                                    <div className="font-mono" style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                                                        ₹{total.toLocaleString('en-IN')}
                                                    </div>
                                                </div>
                                                <span className="status-pill status-accepted">{o.status || 'CONFIRMED'}</span>
                                                <Link
                                                    to="/orders"
                                                    className="btn-editorial btn-editorial-outline"
                                                    style={{ fontSize: '10px', padding: '0.4rem 0.8rem', color: 'var(--ink-primary)', borderColor: 'var(--ink-primary)' }}
                                                >
                                                    RECEIPT // →
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    )}

                    {activeTab === 'wishlist' && (
                        <div className="console-tab-pane" role="tabpanel">
                            <div className="console-panel-head">
                                <div>
                                    <h2 className="console-panel-title">SAVED ITEMS &amp; ESSENTIALS</h2>
                                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--ink-muted)' }}>
                                        WATCHED CATALOGUE ITEMS FOR CURRENT TERM
                                    </span>
                                </div>
                                <Link to="/wishlist" className="btn-editorial btn-editorial-ink" style={{ fontSize: '10px', padding: '0.4rem 0.8rem' }}>
                                    MANAGE WISHLIST // →
                                </Link>
                            </div>

                            {wishlistProducts.length === 0 ? (
                                <div style={{ padding: '2.5rem', textAlign: 'center', background: '#efe9dc', border: '1.5px solid var(--ink-primary)' }} className="font-mono">
                                    <p style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
                                        YOUR SAVED WISHLIST IS CURRENTLY EMPTY.
                                    </p>
                                    <Link to="/marketplace" className="btn-editorial btn-editorial-primary">
                                        EXPLORE INVENTORY TO SAVE FINDS // →
                                    </Link>
                                </div>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem' }}>
                                    {wishlistProducts.map((w) => (
                                        <div
                                            key={w.id}
                                            style={{
                                                border: '1.5px solid var(--ink-primary)',
                                                background: 'var(--paper-white)',
                                                padding: '1rem',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'space-between'
                                            }}
                                        >
                                            <div className="item-thumb-box" style={{ width: '100%', height: '140px', marginBottom: '0.75rem' }}>
                                                <img src={resolveImagePath(w.image)} alt={w.name} />
                                            </div>
                                            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: '0.25rem' }}>{w.name}</h4>
                                            <div className="font-mono" style={{ fontSize: '1.1rem', color: 'var(--accent-red)', fontWeight: 700, marginBottom: '0.75rem' }}>
                                                ₹{Number(w.price || 0).toLocaleString('en-IN')}
                                            </div>
                                            <Link to={`/product?id=${w.id}`} className="btn-editorial btn-editorial-ink" style={{ fontSize: '10px', width: '100%', textAlign: 'center' }}>
                                                VIEW ITEM // →
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'actions' && (
                        <div className="console-tab-pane" role="tabpanel">
                            <div className="console-panel-head">
                                <div>
                                    <h2 className="console-panel-title">QUICK ACCESS DIRECTORY</h2>
                                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--ink-muted)' }}>
                                        FREQUENT ACTIONS ACROSS CAMPUS MART
                                    </span>
                                </div>
                            </div>

                            <div className="quick-actions-grid">
                                <Link to="/marketplace" className="action-tile">
                                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--accent-red)' }}>01 // BROWSE</span>
                                    <h3 className="action-tile-title">FULL CATALOGUE</h3>
                                    <span className="action-tile-sub">Search books, tech &amp; dorm gear →</span>
                                </Link>

                                <Link to="/cart" className="action-tile">
                                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--accent-red)' }}>02 // CHECKOUT</span>
                                    <h3 className="action-tile-title">SHOPPING CART</h3>
                                    <span className="action-tile-sub">Review items &amp; finalize order →</span>
                                </Link>

                                <Link to="/create-listing" className="action-tile">
                                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--accent-red)' }}>03 // CIRCULATE</span>
                                    <h3 className="action-tile-title">SELL AN ITEM</h3>
                                    <span className="action-tile-sub">Pass tools to another student →</span>
                                </Link>

                                <Link to="/contact" className="action-tile">
                                    <span className="font-mono" style={{ fontSize: '10px', color: 'var(--accent-red)' }}>04 // SUPPORT</span>
                                    <h3 className="action-tile-title">HELP DESK</h3>
                                    <span className="action-tile-sub">Report order or handoff issue →</span>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <footer
                style={{
                    backgroundColor: 'var(--dark-loam, #241a12)',
                    color: 'var(--paper-white, #fffdf8)',
                    padding: '2rem 3.5rem',
                    borderTop: '1.5px solid var(--accent-red, #ef493c)',
                    marginTop: 'auto'
                }}
            >
                <div
                    style={{
                        maxWidth: '1200px',
                        margin: '0 auto',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '1rem',
                        fontFamily: 'var(--font-mono, monospace)',
                        fontSize: '10.5px',
                        letterSpacing: '0.18em',
                        color: 'var(--paper-muted, rgba(255, 253, 248, 0.6))'
                    }}
                >
                    <div>
                        <Link to="/" className="logo nav-brand" style={{ fontSize: '1.3rem', marginRight: '1.5rem' }}>
                            CAMPUS MART<span className="brand-red">.</span>
                        </Link>
                        <span>BUYER DESK // CHITKARA NETWORK</span>
                    </div>
                    <div>
                        <Link to="/marketplace" style={{ color: 'inherit', marginRight: '1.25rem' }}>CATALOGUE</Link>
                        <Link to="/orders" style={{ color: 'inherit', marginRight: '1.25rem' }}>ORDERS</Link>
                        <Link to="/offers?view=buyer" style={{ color: 'inherit', marginRight: '1.25rem' }}>OFFERS</Link>
                        <Link to="/" style={{ color: 'var(--accent-red, #ef493c)' }}>HOME // →</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

