import React, { useMemo, useState } from 'react';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const REVIEW_FILTERS = [
    { key: 'all', label: 'All Reviews' },
    { key: 'marketplace', label: '🛍️ Marketplace Purchases' },
    { key: 'offers', label: '🏷️ Price Negotiation Offers' },
    { key: 'services', label: '🛠️ Student Skill Services' },
    { key: 'tuck', label: '✏️ Tuck Shop Deliveries' }
];

const INITIAL_REVIEW_FORM = {
    author: '',
    category: 'marketplace',
    rating: 5,
    item: '',
    comment: ''
};

function formatStars(rating) {
    const clamped = Math.max(0, Math.min(5, Number(rating) || 0));
    return '★'.repeat(clamped) + '☆'.repeat(5 - clamped);
}

export default function ReviewsPage() {
    const { reviews, addReview } = useApp();
    const [activeCat, setActiveCat] = useState('all');
    const [modalOpen, setModalOpen] = useState(false);

    const [author, setAuthor] = useState(INITIAL_REVIEW_FORM.author);
    const [category, setCategory] = useState(INITIAL_REVIEW_FORM.category);
    const [rating, setRating] = useState(INITIAL_REVIEW_FORM.rating);
    const [item, setItem] = useState(INITIAL_REVIEW_FORM.item);
    const [comment, setComment] = useState(INITIAL_REVIEW_FORM.comment);

    const filteredReviews = useMemo(() => {
        if (activeCat === 'all') return reviews;
        return reviews.filter((r) => r.category === activeCat);
    }, [activeCat, reviews]);

    const resetReviewForm = () => {
        setAuthor(INITIAL_REVIEW_FORM.author);
        setCategory(INITIAL_REVIEW_FORM.category);
        setRating(INITIAL_REVIEW_FORM.rating);
        setItem(INITIAL_REVIEW_FORM.item);
        setComment(INITIAL_REVIEW_FORM.comment);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addReview({
            author: author.trim(),
            role: 'Verified Campus Member',
            rating: Number(rating),
            category,
            item: item.trim(),
            comment: comment.trim(),
            date: new Date().toISOString().split('T')[0]
        });
        setModalOpen(false);
        resetReviewForm();
    };

    return (
        <>
            <Navbar />

            <div style={{ background: 'linear-gradient(135deg, #172554 0%, #1E2332 100%)', color: 'var(--neutral-white)', padding: '3.5rem 0', textAlign: 'center' }}>
                <div className="container">
                    <span
                        style={{
                            background: 'rgba(255,155,113,0.25)',
                            color: 'var(--accent)',
                            padding: '5px 16px',
                            borderRadius: '999px',
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                            display: 'inline-block',
                            marginBottom: '0.75rem'
                        }}
                    >
                        Verified Student Feedback
                    </span>
                    <h1 style={{ fontSize: '2.6rem', color: 'var(--neutral-white)', marginBottom: '0.75rem' }}>
                        ⭐ CampusMart Reviews
                    </h1>
                    <p style={{ color: '#94A3B8', maxWidth: '650px', margin: '0 auto', fontSize: '1.1rem', lineHeight: 1.6 }}>
                        100% authentic ratings from university peers. See why thousands of students trust CampusMart for buying, selling, and academic services.
                    </p>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div className="grid grid-cols-4" style={{ gap: '1.5rem', marginBottom: '3.5rem' }}>
                        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid #F59E0B' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-charcoal)', marginBottom: '0.25rem' }}>4.9 / 5</div>
                            <div style={{ color: '#F59E0B', fontSize: '1.1rem', marginBottom: '0.4rem' }}>★★★★★</div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', margin: 0 }}>Overall Satisfaction Rating</p>
                        </div>

                        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid var(--secondary-blue)' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-charcoal)', marginBottom: '0.25rem' }}>1,200+</div>
                            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--secondary-blue)', marginBottom: '0.4rem' }}>Orders Handed Over</div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', margin: 0 }}>In-person hostel &amp; campus pickups</p>
                        </div>

                        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid #10B981' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-charcoal)', marginBottom: '0.25rem' }}>98.4%</div>
                            <div style={{ fontSize: '1rem', fontWeight: 700, color: '#10B981', marginBottom: '0.4rem' }}>Seller Trust Score</div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', margin: 0 }}>Verified college email credentials</p>
                        </div>

                        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid var(--accent-orange)' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-charcoal)', marginBottom: '0.25rem' }}>450+</div>
                            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--accent-dark)', marginBottom: '0.4rem' }}>Offers Negotiated</div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', margin: 0 }}>Fair prices agreed via Offer tool</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }} id="review-filter-tabs">
                            {REVIEW_FILTERS.map((f) => (
                                <button
                                    key={f.key}
                                    type="button"
                                    aria-pressed={activeCat === f.key}
                                    className={`btn btn-sm review-filter-btn ${activeCat === f.key ? 'btn-primary' : 'btn-outline'}`}
                                    onClick={() => setActiveCat(f.key)}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>

                        <button type="button" onClick={() => setModalOpen(true)} className="btn btn-accent">
                            ✍️ Write a Campus Review
                        </button>
                    </div>

                    <div className="grid grid-cols-3" style={{ gap: '1.5rem', marginBottom: '3.5rem' }} id="reviews-list-container">
                        {filteredReviews.map((r, idx) => {
                            const stars = formatStars(r.rating);
                            return (
                                <div key={idx} className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                            <div>
                                                <div style={{ color: '#F59E0B', fontSize: '1.05rem', letterSpacing: '2px' }}>{stars}</div>
                                                <h4 style={{ fontSize: '1rem', marginTop: '0.25rem' }}>{r.item}</h4>
                                            </div>
                                            <span className="badge-tag" style={{ position: 'static', background: '#EBF2FF', color: '#3B5CCC', fontSize: '0.72rem' }}>
                                                Verified Student
                                            </span>
                                        </div>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                                            &quot;{r.comment}&quot;
                                        </p>
                                    </div>
                                    <div style={{ borderTop: '1px solid var(--neutral-border)', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <strong style={{ fontSize: '0.85rem', display: 'block' }}>👤 {r.author}</strong>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--neutral-text-muted)' }}>
                                                {r.role || 'Campus Student'}
                                            </span>
                                        </div>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--neutral-text-muted)' }}>{r.date}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </main>

            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="✍️ Submit a Peer Review" maxWidth="520px">
                <form id="add-review-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="review-author">Your Full Name *</label>
                        <input
                            type="text"
                            id="review-author"
                            className="form-control"
                            placeholder="e.g. Ananya Sen"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="review-category">Category *</label>
                            <select id="review-category" className="form-select" value={category} onChange={(e) => setCategory(e.target.value)} required>
                                <option value="marketplace">🛍️ Marketplace Item</option>
                                <option value="offers">🏷️ Price Negotiation Offer</option>
                                <option value="services">🛠️ Student Skill Service</option>
                                <option value="tuck">✏️ Tuck Shop Order</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="review-rating">Rating *</label>
                            <select id="review-rating" className="form-select" value={rating} onChange={(e) => setRating(Number(e.target.value))} required>
                                <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                                <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                                <option value={3}>⭐⭐⭐ (3/5)</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="review-item">Item / Service Name *</label>
                        <input
                            type="text"
                            id="review-item"
                            className="form-control"
                            placeholder="e.g. Casio Scientific Calculator or Python Tutor"
                            value={item}
                            onChange={(e) => setItem(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="review-comment">Your Review Comment *</label>
                        <textarea
                            id="review-comment"
                            className="form-control"
                            rows={3}
                            placeholder="Share your experience dealing with this student peer..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                        ></textarea>
                    </div>

                    <div className="modal-footer" style={{ padding: '1rem 0 0' }}>
                        <button type="button" onClick={() => setModalOpen(false)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-accent">
                            Publish Review
                        </button>
                    </div>
                </form>
            </Modal>

            <Footer />
        </>
    );
}

