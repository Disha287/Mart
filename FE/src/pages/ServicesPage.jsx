import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import Navbar from '../components/Navbar';
import StarRating from '../components/StarRating';
import { useApp } from '../context/AppContext';
import { buildWhatsAppLink, formatCurrency, resolveImagePath } from '../utils/helpers';

const FALLBACK_IMAGE = '/assets/images/campus-fallback.jpg';
const DEFAULT_PROVIDER_IMAGE = 'assets/images/products/unsplash_36fca5472f42c50ec043af433c5fea1b.jpg';

const SERVICE_CATEGORIES = [
    { value: 'all', label: 'All 7 Categories' },
    { value: 'Birthday & Celebrations', label: '🎂 Birthday & Celebrations' },
    { value: 'Clothing & Fashion', label: '👕 Clothing & Fashion' },
    { value: 'Food & Snacks', label: '🍔 Food & Snacks' },
    { value: 'Electronics & Tech', label: '💻 Electronics & Tech' },
    { value: 'Academic Help', label: '📚 Academic Help' },
    { value: 'Design & Creative', label: '🎨 Design & Creative' },
    { value: 'Hardware / Technical Help', label: '🔧 Hardware / Technical Help' }
];

function matchesServiceFilter(provider, activeCat, query) {
    if (activeCat !== 'all' && provider.category.toLowerCase() !== activeCat.toLowerCase()) {
        return false;
    }
    if (!query) return true;
    return (
        provider.name.toLowerCase().includes(query) ||
        provider.category.toLowerCase().includes(query) ||
        provider.description.toLowerCase().includes(query) ||
        Boolean(provider.skills && provider.skills.some((s) => s.toLowerCase().includes(query)))
    );
}

export default function ServicesPage() {
    const { serviceProviders, addServiceProvider, showToast } = useApp();
    const [searchParams] = useSearchParams();

    const [activeCat, setActiveCat] = useState(searchParams.get('cat') || 'all');
    const [search, setSearch] = useState('');
    const [modalOpen, setModalOpen] = useState(false);

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [category, setCategory] = useState('Birthday & Celebrations');
    const [skills, setSkills] = useState('');
    const [price, setPrice] = useState('');
    const [exp, setExp] = useState('');
    const [desc, setDesc] = useState('');

    useEffect(() => {
        const cat = searchParams.get('cat');
        if (cat) setActiveCat(cat);
    }, [searchParams]);

    const filteredProviders = useMemo(() => {
        const query = search.toLowerCase().trim();
        return serviceProviders.filter((p) => matchesServiceFilter(p, activeCat, query));
    }, [activeCat, search, serviceProviders]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !phone.trim() || !category || !Number(price) || !desc.trim()) {
            showToast('Please fill in all required fields', 'warning');
            return;
        }
        addServiceProvider({
            id: 'srv_prov_' + Date.now(),
            name: name.trim(),
            category,
            skills: skills.trim() ? skills.split(',').map((s) => s.trim()) : ['Campus Service'],
            description: desc.trim(),
            startingPrice: Number(price),
            experience: exp.trim() || 'Campus Student Specialist',
            rating: 5.0,
            trustScore: 92,
            completedCount: 1,
            phone: phone.trim(),
            image: DEFAULT_PROVIDER_IMAGE
        });

        setModalOpen(false);
        setName('');
        setPhone('');
        setSkills('');
        setPrice('');
        setExp('');
        setDesc('');
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--primary-charcoal)', color: 'var(--neutral-white)', padding: '2.5rem 0' }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2.2rem', color: 'var(--neutral-white)', marginBottom: '0.35rem' }}>
                            🛠️ Student Skill Services
                        </h1>
                        <p style={{ color: '#94A3B8' }}>Discover expert peer talent across 7 dedicated campus categories</p>
                    </div>
                    <button type="button" onClick={() => setModalOpen(true)} className="btn btn-accent btn-lg">
                        🌟 Offer Your Services
                    </button>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }} id="service-cat-filters">
                        {SERVICE_CATEGORIES.map((c) => (
                            <button
                                key={c.value}
                                type="button"
                                aria-pressed={activeCat.toLowerCase() === c.value.toLowerCase()}
                                className={`btn btn-sm cat-pill ${activeCat.toLowerCase() === c.value.toLowerCase() ? 'btn-primary' : 'btn-outline'}`}
                                onClick={() => setActiveCat(c.value)}
                            >
                                {c.label}
                            </button>
                        ))}
                    </div>

                    <div style={{ marginBottom: '2rem', maxWidth: '500px' }}>
                        <input
                            type="text"
                            id="service-search-input"
                            aria-label="Search campus service providers"
                            className="form-control"
                            placeholder="Search provider name, skill, or service description..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-3" id="services-providers-grid">
                        {filteredProviders.length === 0 ? (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 1.5rem' }} className="card">
                                <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🛠️</div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No providers found for this category</h3>
                                <p style={{ color: 'var(--neutral-text-muted)', marginBottom: '1.5rem' }}>
                                    Be the first to offer your services in this category!
                                </p>
                                <button type="button" onClick={() => setModalOpen(true)} className="btn btn-accent">
                                    Offer Your Services Now
                                </button>
                            </div>
                        ) : (
                            filteredProviders.map((p) => {
                                const waMsg = `Hi ${p.name}, I found your service listing for "${p.category}" on CampusMart. I'd like to hire/inquire about your starting price of ${formatCurrency(p.startingPrice)}.`;
                                const waUrl = buildWhatsAppLink(p.phone || '9876543210', waMsg);

                                return (
                                    <div key={p.id} className="card product-card">
                                        <div style={{ position: 'relative', paddingTop: '60%', background: 'var(--primary-charcoal)', overflow: 'hidden' }}>
                                            <img
                                                src={resolveImagePath(p.image)}
                                                alt={p.name}
                                                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                                                onError={(e) => {
                                                    e.currentTarget.src = FALLBACK_IMAGE;
                                                }}
                                            />
                                            <span className="badge-tag badge-fixed" style={{ top: '10px', left: '10px' }}>
                                                {p.category}
                                            </span>
                                        </div>

                                        <div className="product-content">
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <h3 style={{ fontSize: '1.15rem' }}>{p.name}</h3>
                                                <span className="trust-badge">🛡️ {p.trustScore || 95}</span>
                                            </div>

                                            <p
                                                style={{
                                                    fontSize: '0.85rem',
                                                    color: 'var(--neutral-text-muted)',
                                                    marginBottom: '0.75rem',
                                                    display: '-webkit-box',
                                                    WebkitLineClamp: 2,
                                                    WebkitBoxOrient: 'vertical',
                                                    overflow: 'hidden'
                                                }}
                                            >
                                                {p.description}
                                            </p>

                                            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '1rem' }}>
                                                {(p.skills || []).map((s, idx) => (
                                                    <span
                                                        key={idx}
                                                        style={{
                                                            background: 'var(--secondary-blue-light)',
                                                            color: 'var(--secondary-blue)',
                                                            fontSize: '0.75rem',
                                                            fontWeight: 600,
                                                            padding: '2px 8px',
                                                            borderRadius: 'var(--radius-sm)'
                                                        }}
                                                    >
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--neutral-text-muted)', marginBottom: '0.75rem' }}>
                                                <span>💼 {p.experience || 'Student Expert'}</span>
                                                <span>✅ {p.completedCount || 10}+ Jobs Completed</span>
                                            </div>

                                            <div className="product-price-wrap">
                                                <div>
                                                    <span style={{ fontSize: '0.75rem', color: 'var(--neutral-text-muted)', display: 'block' }}>
                                                        Starting from
                                                    </span>
                                                    <div className="product-price">{formatCurrency(p.startingPrice)}</div>
                                                </div>
                                                <div>
                                                    <StarRating rating={p.rating || 4.9} />
                                                </div>
                                            </div>

                                            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                                                <a
                                                    href={waUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-accent btn-block btn-sm"
                                                    style={{ backgroundColor: '#25D366', color: 'white' }}
                                                >
                                                    💬 WhatsApp Contact
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </main>

            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="🌟 Register as a Campus Service Provider" maxWidth="600px">
                <form id="register-provider-form" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="provider-reg-name">Full Name</label>
                            <input
                                type="text"
                                id="provider-reg-name"
                                className="form-control"
                                placeholder="e.g. Karan Sharma"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="provider-reg-phone">WhatsApp Phone Number</label>
                            <input
                                type="tel"
                                id="provider-reg-phone"
                                className="form-control"
                                placeholder="9876543210"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="provider-reg-category">Service Category (Choose from exact 7 categories)</label>
                        <select id="provider-reg-category" className="form-select" value={category} onChange={(e) => setCategory(e.target.value)} required>
                            {SERVICE_CATEGORIES.filter((c) => c.value !== 'all').map((c) => (
                                <option key={c.value} value={c.value}>
                                    {c.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="provider-reg-skills">Key Skills (Comma separated)</label>
                            <input
                                type="text"
                                id="provider-reg-skills"
                                className="form-control"
                                placeholder="e.g. Python, Figma, Circuitry"
                                value={skills}
                                onChange={(e) => setSkills(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="provider-reg-price">Starting Price (₹)</label>
                            <input
                                type="number"
                                id="provider-reg-price"
                                className="form-control"
                                placeholder="199"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="provider-reg-exp">Experience / Credentials</label>
                        <input
                            type="text"
                            id="provider-reg-exp"
                            className="form-control"
                            placeholder="e.g. 2+ Years College Fest Lead"
                            value={exp}
                            onChange={(e) => setExp(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="provider-reg-desc">Description of Services Offered</label>
                        <textarea
                            id="provider-reg-desc"
                            className="form-control"
                            rows={3}
                            placeholder="Describe how you help campus peers..."
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                            required
                        ></textarea>
                    </div>

                    <div className="modal-footer" style={{ padding: '1rem 0 0' }}>
                        <button type="button" onClick={() => setModalOpen(false)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-accent">
                            Publish Provider Profile
                        </button>
                    </div>
                </form>
            </Modal>

            <Footer />
        </>
    );
}

