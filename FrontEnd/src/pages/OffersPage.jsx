import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { buildWhatsAppLink, formatCurrency, resolveImagePath } from '../utils/helpers';

export default function OffersPage() {
    const {
        user,
        products,
        updateOfferStatus,
        cancelOffer,
        orderAtOfferPrice,
        toggleDemoRole
    } = useApp();
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const initialView = useMemo(() => {
        const viewParam = searchParams.get('view') || searchParams.get('tab');
        if (viewParam === 'seller' || viewParam === 'buyer') return viewParam;
        return user?.role === 'seller' ? 'seller' : 'buyer';
    }, [searchParams, user?.role]);

    const [activeTab, setActiveTab] = useState(initialView);

    useEffect(() => {
        const viewParam = searchParams.get('view') || searchParams.get('tab');
        if (viewParam === 'seller' || viewParam === 'buyer') {
            setActiveTab(viewParam);
        }
    }, [searchParams]);

    const switchTab = (tab) => {
        setActiveTab(tab);
        setSearchParams({ view: tab });
    };

    const handleRoleSwitch = () => {
        const nextUser = toggleDemoRole();
        const nextTab = nextUser.role === 'seller' ? 'seller' : 'buyer';
        switchTab(nextTab);
    };

    const sellerOffers = useMemo(() => {
        let sellerProds = products;
        if (user && user.role === 'seller') {
            sellerProds = products.filter((p) => p.sellerId === user.id || p.sellerName === user.name);
        } else {
            sellerProds = products.filter(
                (p) => p.sellerName === 'Aman Verma' || p.sellerId === 'usr_seller_1' || (p.offers && p.offers.length > 0)
            );
        }
        const list = [];
        sellerProds.forEach((p) => {
            if (p.offers && p.offers.length > 0) {
                p.offers.forEach((of) => {
                    list.push({
                        ...of,
                        productId: p.id,
                        productName: p.name,
                        productImage: p.image,
                        productCategory: p.category,
                        originalPrice: p.price,
                        sellerName: p.sellerName
                    });
                });
            }
        });
        return list;
    }, [products, user]);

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
                            productCategory: p.category,
                            originalPrice: p.price,
                            sellerName: p.sellerName,
                            sellerPhone: p.sellerPhone,
                            location: p.location
                        });
                    }
                });
            }
        });
        return list;
    }, [products, user]);

    const handleOrderAtOffer = (prodId, amount) => {
        if (orderAtOfferPrice(prodId, amount)) {
            setTimeout(() => navigate('/orders'), 1200);
        }
    };

    return (
        <>
            <Navbar />

            <div style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 100%)', color: 'var(--neutral-white)', padding: '3rem 0', textAlign: 'center' }}>
                <div className="container">
                    <span
                        style={{
                            background: 'rgba(255,255,255,0.2)',
                            color: '#FFFFFF',
                            padding: '4px 14px',
                            borderRadius: '999px',
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            display: 'inline-block',
                            marginBottom: '0.75rem'
                        }}
                    >
                        Student Bargaining &amp; Price Negotiations
                    </span>
                    <h1 style={{ fontSize: '2.5rem', color: 'var(--neutral-white)', marginBottom: '0.5rem' }} id="offers-page-header-title">
                        {activeTab === 'seller'
                            ? '📥 Received Offers (Seller Control Center)'
                            : '📤 My Offers (Buyer Dashboard)'}
                    </h1>
                    <p style={{ color: '#EDE9FE', fontSize: '1.05rem', maxWidth: '650px', margin: '0 auto' }} id="offers-page-header-desc">
                        {activeTab === 'seller'
                            ? 'Review price negotiation proposals from campus buyers for your items. Accept to close deals or reject.'
                            : 'Track items you made price proposals on, your offered amount, savings, and seller responses in real time.'}
                    </p>
                </div>
            </div>

            <main className="section">
                <div className="container" style={{ maxWidth: '900px' }}>
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '2rem',
                            flexWrap: 'wrap',
                            gap: '1rem',
                            background: 'var(--surface)',
                            padding: '1.25rem 1.5rem',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--border)'
                        }}
                    >
                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                            <button
                                type="button"
                                id="tab-buyer-btn"
                                onClick={() => switchTab('buyer')}
                                className={`btn ${activeTab === 'buyer' ? 'btn-primary' : 'btn-outline'}`}
                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}
                            >
                                📤 Offers I&apos;ve Made (Buyer View)
                                <span
                                    id="buyer-offers-count-badge"
                                    style={{ background: 'rgba(255,255,255,0.25)', padding: '2px 8px', borderRadius: '999px', fontSize: '0.75rem' }}
                                >
                                    {buyerOffers.length}
                                </span>
                            </button>
                            <button
                                type="button"
                                id="tab-seller-btn"
                                onClick={() => switchTab('seller')}
                                className={`btn ${activeTab === 'seller' ? 'btn-primary' : 'btn-outline'}`}
                                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}
                            >
                                📥 Offers Received (Seller View)
                                <span
                                    id="seller-offers-count-badge"
                                    style={{ background: 'rgba(0,0,0,0.08)', padding: '2px 8px', borderRadius: '999px', fontSize: '0.75rem' }}
                                >
                                    {sellerOffers.length}
                                </span>
                            </button>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }} id="current-user-role-label">
                                {user ? (
                                    <>
                                        Signed in: <strong>{user.name}</strong> ({user.role.toUpperCase()})
                                    </>
                                ) : (
                                    <>
                                        Signed in as Demo Buyer: <strong>Rahul Sharma</strong>
                                    </>
                                )}
                            </span>
                            <button
                                type="button"
                                onClick={handleRoleSwitch}
                                className="btn btn-outline btn-sm"
                                style={{ fontSize: '0.8rem', borderColor: 'var(--border)' }}
                            >
                                🔄 Switch Role Demo
                            </button>
                        </div>
                    </div>

                    <div id="offers-list-container">
                        {activeTab === 'seller' ? (
                            sellerOffers.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                    <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🏷️</div>
                                    <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>No Incoming Buyer Offers</h3>
                                    <p style={{ color: 'var(--neutral-text-muted)', maxWidth: '500px', margin: '0 auto 1.5rem auto' }}>
                                        When university buyers submit price negotiation proposals on your listed products, they will appear here with instant Accept / Reject options.
                                    </p>
                                    <Link to="/create-listing" className="btn btn-accent">
                                        Create New Listing
                                    </Link>
                                </div>
                            ) : (
                                sellerOffers.map((of) => {
                                    const discountPct = Math.round(((of.originalPrice - of.amount) / of.originalPrice) * 100);
                                    const waMsg = `Hi ${of.buyerName}, regarding your offer of ${formatCurrency(of.amount)} for "${of.productName}" on CampusMart: `;
                                    const waUrl = buildWhatsAppLink(of.buyerPhone || '9876543210', waMsg);

                                    return (
                                        <div
                                            key={of.offerId}
                                            className="card"
                                            style={{
                                                padding: '1.5rem',
                                                marginBottom: '1.5rem',
                                                borderLeft: `4px solid ${of.status === 'Accepted' ? '#10B981' : of.status === 'Rejected' ? '#EF4444' : '#8B5CF6'}`
                                            }}
                                        >
                                            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                                <img
                                                    src={resolveImagePath(of.productImage)}
                                                    alt={of.productName}
                                                    style={{ width: '85px', height: '85px', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1px solid var(--neutral-border)' }}
                                                    onError={(e) => {
                                                        e.currentTarget.src = '/assets/images/campus-fallback.jpg';
                                                    }}
                                                />
                                                <div style={{ flex: 1, minWidth: '250px' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                                                        <div>
                                                            <span style={{ fontSize: '0.75rem', color: 'var(--neutral-text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>
                                                                {of.productCategory || 'Product Listing'}
                                                            </span>
                                                            <h3 style={{ fontSize: '1.2rem', marginTop: '0.1rem', color: 'var(--primary-charcoal)' }}>
                                                                <Link to={`/product?id=${of.productId}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                                                    {of.productName}
                                                                </Link>
                                                            </h3>
                                                        </div>
                                                        {of.status === 'Accepted' ? (
                                                            <span className="badge-tag" style={{ position: 'static', background: '#DCFCE7', color: '#166534', fontWeight: 700 }}>
                                                                ✅ Accepted
                                                            </span>
                                                        ) : of.status === 'Rejected' ? (
                                                            <span className="badge-tag" style={{ position: 'static', background: '#FEE2E2', color: '#991B1B', fontWeight: 700 }}>
                                                                ❌ Rejected
                                                            </span>
                                                        ) : (
                                                            <span className="badge-tag" style={{ position: 'static', background: '#FEF3C7', color: '#92400E', fontWeight: 700 }}>
                                                                ⏳ Pending Review
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', margin: '0.75rem 0', flexWrap: 'wrap' }}>
                                                        <div>
                                                            <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', display: 'block' }}>
                                                                Buyer&apos;s Proposed Price:
                                                            </span>
                                                            <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--accent-dark)' }}>
                                                                {formatCurrency(of.amount)}
                                                            </span>
                                                            <span style={{ fontSize: '0.8rem', color: '#10B981', fontWeight: 700, marginLeft: '4px' }}>
                                                                ({discountPct > 0 ? `${discountPct}% below listed` : 'Matching price'})
                                                            </span>
                                                        </div>
                                                        <div style={{ borderLeft: '1px solid var(--neutral-border)', paddingLeft: '1.5rem' }}>
                                                            <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', display: 'block' }}>
                                                                Original Listing Price:
                                                            </span>
                                                            <span style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--neutral-text-muted)', textDecoration: 'line-through' }}>
                                                                {formatCurrency(of.originalPrice)}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div
                                                        style={{
                                                            display: 'flex',
                                                            justifyContent: 'space-between',
                                                            alignItems: 'center',
                                                            borderTop: '1px solid var(--neutral-border)',
                                                            paddingTop: '0.85rem',
                                                            marginTop: '0.85rem',
                                                            flexWrap: 'wrap',
                                                            gap: '0.75rem'
                                                        }}
                                                    >
                                                        <div>
                                                            <span style={{ fontSize: '0.85rem', color: 'var(--primary-charcoal)' }}>
                                                                👤 Buyer: <strong>{of.buyerName}</strong>
                                                            </span>
                                                            <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', marginLeft: '0.5rem' }}>
                                                                • Date: {of.date}
                                                            </span>
                                                        </div>

                                                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                            {of.status === 'Pending' && (
                                                                <>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => updateOfferStatus(of.productId, of.offerId, 'Accepted')}
                                                                        className="btn btn-accent btn-sm"
                                                                    >
                                                                        ✅ Accept Offer
                                                                    </button>
                                                                    <button
                                                                        type="button"
                                                                        onClick={() => updateOfferStatus(of.productId, of.offerId, 'Rejected')}
                                                                        className="btn btn-outline btn-sm"
                                                                        style={{ color: 'var(--danger-red)', borderColor: 'var(--danger-red)' }}
                                                                    >
                                                                        ❌ Reject
                                                                    </button>
                                                                </>
                                                            )}
                                                            <a
                                                                href={waUrl}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="btn btn-sm"
                                                                style={{ background: '#25D366', color: 'white', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                                            >
                                                                💬 WhatsApp Buyer
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )
                        ) : buyerOffers.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🛍️</div>
                                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>You haven&apos;t made any price offers yet</h3>
                                <p style={{ color: 'var(--neutral-text-muted)', maxWidth: '520px', margin: '0 auto 1.5rem auto' }}>
                                    Want to negotiate a deal? Visit any product listing in the marketplace and click the &quot;Make an Offer&quot; button to propose your price directly to the student seller!
                                </p>
                                <Link to="/marketplace" className="btn btn-accent">
                                    Explore Marketplace
                                </Link>
                            </div>
                        ) : (
                            buyerOffers.map((of) => {
                                const savings = of.originalPrice - of.amount;
                                const savingsPct = Math.round((savings / of.originalPrice) * 100);
                                const waMsg = `Hi ${of.sellerName}, I made an offer of ${formatCurrency(of.amount)} on your CampusMart listing "${of.productName}". Is this price acceptable?`;
                                const waUrl = buildWhatsAppLink(of.sellerPhone || '9876543210', waMsg);

                                return (
                                    <div
                                        key={of.offerId}
                                        className="card"
                                        style={{
                                            padding: '1.5rem',
                                            marginBottom: '1.5rem',
                                            borderLeft: `4px solid ${of.status === 'Accepted' ? '#10B981' : of.status === 'Rejected' ? '#EF4444' : '#3B5CCC'}`
                                        }}
                                    >
                                        {of.status === 'Accepted' && (
                                            <div
                                                style={{
                                                    background: '#F0FDF4',
                                                    border: '1px solid #BBF7D0',
                                                    borderRadius: 'var(--radius-md)',
                                                    padding: '0.85rem 1rem',
                                                    marginBottom: '1rem',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    flexWrap: 'wrap',
                                                    gap: '0.5rem'
                                                }}
                                            >
                                                <span style={{ fontSize: '0.85rem', color: '#166534', fontWeight: 600 }}>
                                                    🎉 Great news! The seller accepted your offer of <strong>{formatCurrency(of.amount)}</strong>. You can now confirm your order or arrange handover.
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleOrderAtOffer(of.productId, of.amount)}
                                                    className="btn btn-accent btn-sm"
                                                    style={{ whiteSpace: 'nowrap' }}
                                                >
                                                    🛒 Order at {formatCurrency(of.amount)}
                                                </button>
                                            </div>
                                        )}

                                        {of.status === 'Rejected' && (
                                            <div
                                                style={{
                                                    background: '#FEF2F2',
                                                    border: '1px solid #FECACA',
                                                    borderRadius: 'var(--radius-md)',
                                                    padding: '0.75rem 1rem',
                                                    marginBottom: '1rem'
                                                }}
                                            >
                                                <span style={{ fontSize: '0.85rem', color: '#991B1B' }}>
                                                    The seller could not accept this offer. You can view the listing to propose a revised price.
                                                </span>
                                            </div>
                                        )}

                                        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                                            <img
                                                src={resolveImagePath(of.productImage)}
                                                alt={of.productName}
                                                style={{ width: '85px', height: '85px', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1px solid var(--neutral-border)' }}
                                                onError={(e) => {
                                                    e.currentTarget.src = '/assets/images/campus-fallback.jpg';
                                                }}
                                            />
                                            <div style={{ flex: 1, minWidth: '250px' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                                                    <div>
                                                        <span style={{ fontSize: '0.75rem', color: 'var(--neutral-text-muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>
                                                            {of.productCategory || 'Item Bargained'}
                                                        </span>
                                                        <h3 style={{ fontSize: '1.2rem', marginTop: '0.1rem', color: 'var(--primary-charcoal)' }}>
                                                            <Link to={`/product?id=${of.productId}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                                                {of.productName}
                                                            </Link>
                                                        </h3>
                                                    </div>
                                                    {of.status === 'Accepted' ? (
                                                        <span className="badge-tag" style={{ position: 'static', background: '#DCFCE7', color: '#166534', fontWeight: 700 }}>
                                                            🎉 Offer Accepted!
                                                        </span>
                                                    ) : of.status === 'Rejected' ? (
                                                        <span className="badge-tag" style={{ position: 'static', background: '#FEE2E2', color: '#991B1B', fontWeight: 700 }}>
                                                            ❌ Offer Declined
                                                        </span>
                                                    ) : (
                                                        <span className="badge-tag" style={{ position: 'static', background: '#FEF3C7', color: '#92400E', fontWeight: 700 }}>
                                                            ⏳ Awaiting Seller Response
                                                        </span>
                                                    )}
                                                </div>

                                                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', margin: '0.75rem 0', flexWrap: 'wrap' }}>
                                                    <div>
                                                        <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', display: 'block' }}>
                                                            Your Offered Price:
                                                        </span>
                                                        <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--accent-dark)' }}>
                                                            {formatCurrency(of.amount)}
                                                        </span>
                                                        {savings > 0 && (
                                                            <span style={{ fontSize: '0.8rem', color: '#10B981', fontWeight: 700, marginLeft: '4px' }}>
                                                                (Save {formatCurrency(savings)} • {savingsPct}% OFF)
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div style={{ borderLeft: '1px solid var(--neutral-border)', paddingLeft: '1.5rem' }}>
                                                        <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', display: 'block' }}>
                                                            Original Listing Price:
                                                        </span>
                                                        <span style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--neutral-text-muted)', textDecoration: 'line-through' }}>
                                                            {formatCurrency(of.originalPrice)}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div
                                                    style={{
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        alignItems: 'center',
                                                        borderTop: '1px solid var(--neutral-border)',
                                                        paddingTop: '0.85rem',
                                                        marginTop: '0.85rem',
                                                        flexWrap: 'wrap',
                                                        gap: '0.75rem'
                                                    }}
                                                >
                                                    <div>
                                                        <span style={{ fontSize: '0.85rem', color: 'var(--primary-charcoal)' }}>
                                                            🏷️ Seller: <strong>{of.sellerName}</strong>
                                                        </span>
                                                        <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', marginLeft: '0.5rem' }}>
                                                            📍 {of.location || 'Campus Hostel'} • Offer Date: {of.date}
                                                        </span>
                                                    </div>

                                                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                        {of.status === 'Accepted' && (
                                                            <button
                                                                type="button"
                                                                onClick={() => handleOrderAtOffer(of.productId, of.amount)}
                                                                className="btn btn-accent btn-sm"
                                                            >
                                                                🛒 Order at {formatCurrency(of.amount)}
                                                            </button>
                                                        )}
                                                        {of.status === 'Pending' && (
                                                            <button
                                                                type="button"
                                                                onClick={() => cancelOffer(of.productId, of.offerId)}
                                                                className="btn btn-outline btn-sm"
                                                                style={{ color: 'var(--danger-red)', borderColor: 'var(--danger-red)' }}
                                                            >
                                                                🗑️ Cancel Offer
                                                            </button>
                                                        )}
                                                        {of.status === 'Rejected' && (
                                                            <Link to={`/product?id=${of.productId}`} className="btn btn-primary btn-sm">
                                                                🛍️ Make New Offer
                                                            </Link>
                                                        )}
                                                        <a
                                                            href={waUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="btn btn-sm"
                                                            style={{ background: '#25D366', color: 'white', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                                        >
                                                            💬 WhatsApp Seller
                                                        </a>
                                                    </div>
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

            <Footer />
        </>
    );
}

