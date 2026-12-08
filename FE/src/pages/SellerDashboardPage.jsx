import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { calculateTrustScore } from '../utils/helpers';

export default function SellerDashboardPage() {
    const { user, products, orders } = useApp();

    const stats = useMemo(() => {
        const sellerProducts = products.filter((p) => p.sellerId === user?.id || p.sellerName === user?.name);
        const sellerOrders = orders.filter((o) => o.sellerName === user?.name);

        let totalBids = 0;
        let pendingOffers = 0;
        sellerProducts.forEach((p) => {
            if (p.bids) totalBids += p.bids.length;
            if (p.offers) pendingOffers += p.offers.filter((of) => of.status === 'Pending').length;
        });

        const completedSales = sellerOrders.filter((o) => o.status === 'Completed').length;
        const trustScore = calculateTrustScore(user?.rating || 4.8, completedSales);

        return {
            totalListings: sellerProducts.length,
            totalBids,
            pendingOffers,
            completedSales,
            trustScore
        };
    }, [orders, products, user]);

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--primary-charcoal)', color: 'var(--neutral-white)', padding: '2.5rem 0' }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2.2rem', color: 'var(--neutral-white)', marginBottom: '0.35rem' }}>
                            🚀 Seller Control Center
                        </h1>
                        <p style={{ color: '#94A3B8' }}>
                            Manage your campus product listings, auctions, offers, and sales history
                        </p>
                    </div>
                    <Link to="/create-listing" className="btn btn-accent btn-lg">
                        ➕ Create New Listing
                    </Link>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div className="grid grid-cols-4" id="seller-stats-grid" style={{ marginBottom: '3rem' }}>
                        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--secondary-blue)' }}>
                            <div style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>Total Active Listings</div>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-charcoal)' }} id="stat-total-listings">
                                {stats.totalListings}
                            </div>
                        </div>

                        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-orange)' }}>
                            <div style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>Total Auction Bids</div>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-charcoal)' }} id="stat-active-bids">
                                {stats.totalBids}
                            </div>
                        </div>

                        <Link
                            to="/offers?view=seller"
                            className="card"
                            style={{ padding: '1.5rem', borderLeft: '4px solid #8B5CF6', textDecoration: 'none', color: 'inherit', display: 'block' }}
                        >
                            <div style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>Pending Buyer Offers</div>
                            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-charcoal)' }} id="stat-pending-offers">
                                {stats.pendingOffers}
                            </div>
                        </Link>

                        <div className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--success-green)' }}>
                            <div style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>Completed Sales &amp; Trust</div>
                            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-charcoal)', marginTop: '0.25rem' }}>
                                <span id="stat-completed-sales">{stats.completedSales}</span> Sales •{' '}
                                <span id="stat-trust-score" style={{ color: 'var(--success-green)' }}>
                                    {stats.trustScore}/100
                                </span>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginBottom: '3rem' }}>
                        <h3 style={{ marginBottom: '1.25rem' }}>Seller Management Tools</h3>
                        <div className="grid grid-cols-3">
                            <Link to="/create-listing" className="card" style={{ padding: '2rem', textAlign: 'center', borderTop: '4px solid var(--accent-orange)' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>➕</div>
                                <h3 style={{ fontSize: '1.2rem' }}>Create Listing</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>Publish fixed-price or auction listings.</p>
                            </Link>

                            <Link to="/my-listings" className="card" style={{ padding: '2rem', textAlign: 'center', borderTop: '4px solid var(--secondary-blue)' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📦</div>
                                <h3 style={{ fontSize: '1.2rem' }}>My Listings</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>View, edit, or delete existing listings.</p>
                            </Link>

                            <Link to="/auctions" className="card" style={{ padding: '2rem', textAlign: 'center', borderTop: '4px solid #8B5CF6' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔨</div>
                                <h3 style={{ fontSize: '1.2rem' }}>Manage Auctions</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>Review bids &amp; pick winning buyers.</p>
                            </Link>

                            <Link to="/offers?view=seller" className="card" style={{ padding: '2rem', textAlign: 'center', borderTop: '4px solid var(--success-green)' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🏷️</div>
                                <h3 style={{ fontSize: '1.2rem' }}>Review Offers</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>Accept or reject price negotiation offers.</p>
                            </Link>

                            <Link to="/profile" className="card" style={{ padding: '2rem', textAlign: 'center', borderTop: '4px solid var(--primary-charcoal)' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🛡️</div>
                                <h3 style={{ fontSize: '1.2rem' }}>Trust Score &amp; Profile</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>View ratings and account details.</p>
                            </Link>

                            <Link to="/orders" className="card" style={{ padding: '2rem', textAlign: 'center', borderTop: '4px solid var(--warning-yellow)' }}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📊</div>
                                <h3 style={{ fontSize: '1.2rem' }}>Sales History</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>Track customer orders &amp; completed handovers.</p>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer offersView="seller" />
        </>
    );
}

