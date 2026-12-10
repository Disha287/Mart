import React, { useMemo } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/helpers';

function getSellerAuctionProducts(products, user) {
    const biddingProducts = products.filter((p) => p.listingType === 'bidding');
    if (!user) return biddingProducts;
    return biddingProducts.filter((p) => p.sellerId === user.id || p.sellerName === user.name);
}

function getBidKey(productId, bid, index) {
    return `${productId}-${bid.bidderId || 'bid'}-${bid.date || index}-${index}`;
}

export default function AuctionsPage() {
    const { user, products, selectAuctionWinner } = useApp();

    const auctionProducts = useMemo(
        () => getSellerAuctionProducts(products, user),
        [products, user]
    );

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--accent-orange)', color: 'var(--neutral-white)', padding: '2rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2rem', color: 'var(--neutral-white)' }}>
                        <span aria-hidden="true">🔨</span> Auction Bid Management
                    </h1>
                    <p style={{ color: '#FFF4EC' }}>Review real-time student bids and select winning buyers</p>
                </div>
            </div>

            <main className="section">
                <div className="container" style={{ maxWidth: '850px' }}>
                    <div id="auctions-list-container">
                        {auctionProducts.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                <h3>No active auction listings</h3>
                                <p style={{ color: 'var(--neutral-text-muted)' }}>
                                    Create a bidding listing to start campus auctions.
                                </p>
                            </div>
                        ) : (
                            auctionProducts.map((p) => {
                                const bids = p.bids || [];
                                return (
                                    <div key={p.id} className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                                        <div
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                marginBottom: '1rem',
                                                paddingBottom: '0.75rem',
                                                borderBottom: '1px solid var(--neutral-border)'
                                            }}
                                        >
                                            <h3 style={{ fontSize: '1.2rem' }}>{p.name}</h3>
                                            <span style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--secondary-blue)' }}>
                                                Base Price: {formatCurrency(p.price)}
                                            </span>
                                        </div>
                                        <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Current Bids ({bids.length}):</h4>
                                        {bids.length > 0 ? (
                                            bids.map((b, idx) => (
                                                <div
                                                    key={getBidKey(p.id, b, idx)}
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'space-between',
                                                        padding: '0.65rem 0',
                                                        borderBottom: '1px solid var(--neutral-border)'
                                                    }}
                                                >
                                                    <div>
                                                        <strong><span aria-hidden="true">👤</span> {b.bidderName}</strong>
                                                        <span style={{ fontSize: '0.75rem', color: 'var(--neutral-text-muted)', display: 'block' }}>
                                                            {b.date}
                                                        </span>
                                                    </div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                        <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent-orange)' }}>
                                                            {formatCurrency(b.amount)}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            aria-label={`Pick ${b.bidderName} as winner for ${p.name}`}
                                                            onClick={() => selectAuctionWinner(p.id, b.bidderId, b.bidderName, b.amount)}
                                                            className="btn btn-accent btn-sm"
                                                        >
                                                            <span aria-hidden="true">🏆</span> Pick Winner
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p style={{ color: 'var(--neutral-text-muted)', fontSize: '0.9rem' }}>No bids placed yet.</p>
                                        )}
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

