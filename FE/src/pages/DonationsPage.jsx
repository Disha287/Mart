import React, { useMemo, useState } from 'react';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';
import { buildWhatsAppLink, resolveImagePath } from '../utils/helpers';

export default function DonationsPage() {
    const { donations, addDonation, claimDonation, showToast } = useApp();

    const [itemName, setItemName] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [donorName, setDonorName] = useState('');
    const [donorPhone, setDonorPhone] = useState('');
    const [imageData, setImageData] = useState('');

    const [claimTarget, setClaimTarget] = useState(null);
    const [receiverName, setReceiverName] = useState('');
    const [receiverPhone, setReceiverPhone] = useState('');

    const availableDonations = useMemo(
        () =>
            donations
                .filter((d) => d.status === 'Available')
                .sort((a, b) => new Date(b.datePosted) - new Date(a.datePosted)),
        [donations]
    );

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (evt) => setImageData(evt.target.result);
        reader.onerror = () => showToast('Failed to process image. Using default.', 'warning');
        reader.readAsDataURL(file);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addDonation({
            id: 'don_' + Date.now(),
            itemName: itemName.trim(),
            category,
            description: description.trim(),
            donorName: donorName.trim(),
            donorPhone: donorPhone.trim(),
            receiverName: null,
            receiverPhone: null,
            status: 'Available',
            datePosted: new Date().toISOString().split('T')[0],
            image: imageData || 'assets/images/products/unsplash_a6e5d026a93c70c3bf32136153bb64fa.jpg'
        });

        setItemName('');
        setCategory('');
        setDescription('');
        setDonorName('');
        setDonorPhone('');
        setImageData('');
    };

    const handleClaimSubmit = (e) => {
        e.preventDefault();
        if (!claimTarget || !receiverName.trim() || !receiverPhone.trim()) return;
        const claimed = claimDonation(claimTarget.id, receiverName.trim(), receiverPhone.trim());
        setClaimTarget(null);
        setReceiverName('');
        setReceiverPhone('');

        if (claimed) {
            const msg = `Hi ${claimed.donorName}, I am ${receiverName.trim()}. I would like to collect your donated item: "${claimed.itemName}". Please let me know when and where we can meet!`;
            const waUrl = buildWhatsAppLink(claimed.donorPhone, msg);
            setTimeout(() => window.open(waUrl, '_blank'), 800);
        }
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: 'var(--primary-charcoal)', color: 'var(--neutral-white)', padding: '2.5rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2.2rem', color: 'var(--neutral-white)', marginBottom: '0.5rem' }}>
                        Campus Free Donations
                    </h1>
                    <p style={{ color: '#94A3B8', fontSize: '1rem' }}>
                        Donate your unused items to help fellow students, completely free of cost.
                    </p>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2.5rem' }} className="responsive-layout">
                        <aside>
                            <div className="card" style={{ padding: '1.75rem', position: 'sticky', top: '100px' }}>
                                <h3
                                    style={{
                                        fontSize: '1.25rem',
                                        marginBottom: '1.25rem',
                                        color: 'var(--primary-charcoal)',
                                        borderBottom: '2px solid var(--neutral-border)',
                                        paddingBottom: '0.5rem'
                                    }}
                                >
                                    Donate an Item
                                </h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', marginBottom: '1.5rem' }}>
                                    Fill out this form to list an item you want to give away for free.
                                </p>

                                <form id="donation-form" onSubmit={handleSubmit}>
                                    <div className="form-group">
                                        <label className="form-label">Item Name</label>
                                        <input
                                            type="text"
                                            id="don-itemName"
                                            className="form-control"
                                            placeholder="e.g. Physics Textbook"
                                            value={itemName}
                                            onChange={(e) => setItemName(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Category</label>
                                        <select
                                            id="don-category"
                                            className="form-select"
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            required
                                        >
                                            <option value="" disabled>
                                                Select Category
                                            </option>
                                            <option value="Academic">Academic &amp; Books</option>
                                            <option value="Electronics">Electronics</option>
                                            <option value="Lifestyle">Lifestyle &amp; Hostel</option>
                                            <option value="Fashion">Fashion &amp; Clothing</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Description (Condition, etc.)</label>
                                        <textarea
                                            id="don-description"
                                            className="form-control"
                                            rows={3}
                                            placeholder="Describe the item condition..."
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Item Picture (Browse File)</label>
                                        <input type="file" id="don-image" className="form-control" accept="image/*" onChange={handleImageUpload} />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Your Full Name</label>
                                        <input
                                            type="text"
                                            id="don-name"
                                            className="form-control"
                                            placeholder="John Doe"
                                            value={donorName}
                                            onChange={(e) => setDonorName(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Contact Number</label>
                                        <input
                                            type="tel"
                                            id="don-phone"
                                            className="form-control"
                                            placeholder="For receiver to contact you"
                                            value={donorPhone}
                                            onChange={(e) => setDonorPhone(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary btn-block" style={{ width: '100%' }}>
                                        List for Donation
                                    </button>
                                </form>
                            </div>
                        </aside>

                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-charcoal)' }}>Available Items</h2>
                            </div>

                            <div className="grid grid-cols-2" id="donations-grid" style={{ gap: '1.5rem' }}>
                                {availableDonations.length === 0 ? (
                                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem', color: 'var(--neutral-text-muted)' }}>
                                        No available donations at the moment. Be the first to donate!
                                    </div>
                                ) : (
                                    availableDonations.map((d) => (
                                        <div key={d.id} className="card product-card">
                                            <div className="product-img-wrap" style={{ height: '200px', position: 'relative' }}>
                                                <span className="badge-tag badge-fixed" style={{ position: 'absolute', top: '10px', left: '10px' }}>
                                                    🎁 Available
                                                </span>
                                                <img
                                                    src={resolveImagePath(d.image)}
                                                    alt={d.itemName}
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.currentTarget.src = '/assets/images/campus-fallback.jpg';
                                                    }}
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                />
                                            </div>
                                            <div className="product-content" style={{ padding: '1.25rem' }}>
                                                <span className="product-category">{d.category}</span>
                                                <h3 className="product-title" style={{ marginBottom: '0.5rem' }}>{d.itemName}</h3>
                                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', marginBottom: '1rem', minHeight: '40px' }}>
                                                    {d.description}
                                                </p>

                                                <div
                                                    style={{
                                                        fontSize: '0.85rem',
                                                        marginBottom: '1rem',
                                                        padding: '0.5rem',
                                                        background: 'var(--neutral-white)',
                                                        border: '1px solid var(--neutral-border)',
                                                        borderRadius: 'var(--radius-sm)'
                                                    }}
                                                >
                                                    <strong>Donor:</strong> {d.donorName}
                                                </div>

                                                <div className="product-actions">
                                                    <button
                                                        type="button"
                                                        onClick={() => setClaimTarget(d)}
                                                        className="btn btn-accent btn-block"
                                                        style={{ width: '100%' }}
                                                    >
                                                        🎁 Claim Item
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Modal isOpen={Boolean(claimTarget)} onClose={() => setClaimTarget(null)} title="🎁 Claim Donated Item">
                <form onSubmit={handleClaimSubmit}>
                    <p style={{ color: 'var(--neutral-text-muted)', marginBottom: '1rem' }}>
                        Enter your details to claim <strong>{claimTarget?.itemName}</strong> from {claimTarget?.donorName}.
                    </p>
                    <div className="form-group">
                        <label className="form-label">Your Full Name *</label>
                        <input
                            type="text"
                            className="form-control"
                            value={receiverName}
                            onChange={(e) => setReceiverName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Your Contact Number *</label>
                        <input
                            type="tel"
                            className="form-control"
                            value={receiverPhone}
                            onChange={(e) => setReceiverPhone(e.target.value)}
                            required
                        />
                    </div>
                    <div className="modal-footer" style={{ padding: '1rem 0 0' }}>
                        <button type="button" onClick={() => setClaimTarget(null)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-accent">
                            Confirm Claim &amp; WhatsApp Donor
                        </button>
                    </div>
                </form>
            </Modal>

            <Footer />
        </>
    );
}

