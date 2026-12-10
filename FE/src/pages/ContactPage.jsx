import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const DEFAULT_SUPPORT_TOPIC = 'General Support';

const SUPPORT_TOPICS = [
    { value: 'General Support', label: 'General Support & Guidance' },
    { value: 'Price Offer Issue', label: 'Price Offer / Bargaining Help' },
    { value: 'Listing Verification', label: 'Seller Verification & Listings' },
    { value: 'Order Dispute', label: 'Order Status / Delivery Handover' },
    { value: 'Tuck Shop Inquiry', label: 'Tuck Shop & Stationery Request' },
    { value: 'Report Listing', label: 'Report Inappropriate Listing' }
];

const HOSTEL_REPRESENTATIVES = [
    {
        name: 'Aman Verma',
        area: 'Boys Hostels Block A, B & C',
        whatsappUrl: 'https://wa.me/919123456789?text=Hi%20Aman,%20contacting%20you%20via%20CampusMart.'
    },
    {
        name: 'Priya Patel',
        area: 'Girls Hostels Block 1 & 2',
        whatsappUrl: 'https://wa.me/919898989898?text=Hi%20Priya,%20contacting%20you%20via%20CampusMart.'
    },
    {
        name: 'Karan Sharma',
        area: 'Day Scholars & Central Library Hub',
        whatsappUrl: 'https://wa.me/919876543210?text=Hi%20Karan,%20contacting%20you%20via%20CampusMart.'
    }
];

export default function ContactPage() {
    const { showToast } = useApp();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [topic, setTopic] = useState(DEFAULT_SUPPORT_TOPIC);
    const [hostel, setHostel] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        showToast(`Thank you ${name}! Your "${topic}" ticket has been submitted. We will reach out shortly.`, 'success');
        setName('');
        setEmail('');
        setPhone('');
        setTopic(DEFAULT_SUPPORT_TOPIC);
        setHostel('');
        setMessage('');
    };

    return (
        <>
            <Navbar />

            <div style={{ background: 'linear-gradient(135deg, #172554 0%, #1E293B 100%)', color: 'var(--neutral-white)', padding: '3rem 0', textAlign: 'center' }}>
                <div className="container">
                    <span
                        style={{
                            background: 'rgba(255,155,113,0.2)',
                            color: 'var(--accent)',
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
                        Campus Support Center
                    </span>
                    <h1 style={{ fontSize: '2.5rem', color: 'var(--neutral-white)', marginBottom: '0.5rem' }}>
                        <span aria-hidden="true">📞</span> Contact CampusMart
                    </h1>
                    <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
                        Have questions about an order, seller verification, price negotiations, or campus services? Our student team is here to assist.
                    </p>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div className="grid grid-cols-4" style={{ gap: '1.5rem', marginBottom: '3.5rem' }}>
                        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid #EF4444' }}>
                            <div aria-hidden="true" style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>📍</div>
                            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>Campus Hub</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                                Sec-82, SAS Nagar, Punjab<br />(Chitkara University Hub)
                            </p>
                            <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 700, background: '#DCFCE7', padding: '3px 8px', borderRadius: '4px' }}>
                                Open 9 AM - 8 PM
                            </span>
                        </div>

                        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid var(--secondary-blue)' }}>
                            <div aria-hidden="true" style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>📞</div>
                            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>Campus Helpline</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                                Instant student helpline for urgent queries &amp; verifications
                            </p>
                            <a href="tel:+919876543210" style={{ color: 'var(--secondary-blue)', fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem' }}>
                                (+91) 98765-XXXXX
                            </a>
                        </div>

                        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid var(--accent-orange)' }}>
                            <div aria-hidden="true" style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>✉️</div>
                            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>Official Email</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                                Send questions, dispute reports, or partnership proposals
                            </p>
                            <a href="mailto:contact@campusmart.com" style={{ color: 'var(--accent-orange)', fontWeight: 700, textDecoration: 'none', fontSize: '0.95rem' }}>
                                contact@campusmart.com
                            </a>
                        </div>

                        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', borderTop: '4px solid #25D366' }}>
                            <div aria-hidden="true" style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>💬</div>
                            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>WhatsApp Desk</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                                Chat directly with campus student representatives
                            </p>
                            <a
                                href="https://wa.me/919876543210?text=Hi%20CampusMart%20Support,%20I%20need%20assistance."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm"
                                style={{ background: '#25D366', color: 'white', display: 'inline-block' }}
                            >
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '2.5rem', marginBottom: '3.5rem' }} className="responsive-layout">
                        <div className="card" style={{ padding: '2.25rem' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--primary-charcoal)' }}>
                                Send an Inquiry or Support Request
                            </h2>
                            <p style={{ color: 'var(--neutral-text-muted)', fontSize: '0.9rem', marginBottom: '1.75rem' }}>
                                Submit this quick ticket and a campus representative will contact you via WhatsApp or Email within 24 hours.
                            </p>

                            <form id="contact-form" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label htmlFor="contact-name" className="form-label">Full Name *</label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            className="form-control"
                                            placeholder="e.g. Rahul Sharma"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label htmlFor="contact-email" className="form-label">College Email *</label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            className="form-control"
                                            placeholder="e.g. rahul.s@college.edu"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label htmlFor="contact-phone" className="form-label">WhatsApp Number *</label>
                                        <input
                                            id="contact-phone"
                                            type="tel"
                                            className="form-control"
                                            placeholder="e.g. 9876543210"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label htmlFor="contact-topic" className="form-label">Topic / Department *</label>
                                        <select id="contact-topic" className="form-select" value={topic} onChange={(e) => setTopic(e.target.value)} required>
                                            {SUPPORT_TOPICS.map((item) => (
                                                <option key={item.value} value={item.value}>
                                                    {item.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                                    <label htmlFor="contact-hostel" className="form-label">Hostel / Campus Block (Optional)</label>
                                    <input
                                        id="contact-hostel"
                                        type="text"
                                        className="form-control"
                                        placeholder="e.g. Hostel Block B, Room 204"
                                        value={hostel}
                                        onChange={(e) => setHostel(e.target.value)}
                                    />
                                </div>

                                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                                    <label htmlFor="contact-message" className="form-label">Your Message or Issue Description *</label>
                                    <textarea
                                        id="contact-message"
                                        className="form-control"
                                        rows={4}
                                        placeholder="Describe how we can help you..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="btn btn-accent btn-lg" style={{ width: '100%' }}>
                                    <span aria-hidden="true">✉️</span> Submit Support Ticket
                                </button>
                            </form>
                        </div>

                        <div>
                            <div className="card" style={{ padding: '1.75rem', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary-charcoal)' }}>
                                    <span aria-hidden="true">🏢</span> Hostel Area Representatives
                                </h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', marginBottom: '1.25rem' }}>
                                    Need help coordinating item handovers or Tuck Shop practical deliveries? Reach out to your local block rep:
                                </p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {HOSTEL_REPRESENTATIVES.map((rep, idx) => {
                                        const isLast = idx === HOSTEL_REPRESENTATIVES.length - 1;
                                        return (
                                            <div
                                                key={rep.name}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    ...(isLast
                                                        ? {}
                                                        : { paddingBottom: '0.75rem', borderBottom: '1px solid var(--neutral-border)' })
                                                }}
                                            >
                                                <div>
                                                    <strong style={{ display: 'block', fontSize: '0.95rem' }}>{rep.name}</strong>
                                                    <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)' }}>{rep.area}</span>
                                                </div>
                                                <a
                                                    href={rep.whatsappUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Chat with ${rep.name} on WhatsApp`}
                                                    className="btn btn-outline btn-sm"
                                                >
                                                    WhatsApp
                                                </a>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="card" style={{ padding: '1.75rem', background: '#F8FAFC', border: '1px solid var(--neutral-border)' }}>
                                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.75rem', color: 'var(--primary-charcoal)' }}>
                                    <span aria-hidden="true">💡</span> Quick Tip
                                </h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', lineHeight: 1.6, margin: 0 }}>
                                    For faster price agreements, check out our{' '}
                                    <strong>
                                        <Link to="/offers" style={{ color: 'var(--secondary-blue)' }}>
                                            Price Negotiation Offers
                                        </Link>
                                    </strong>{' '}
                                    system. Sellers can review and accept discounted proposals directly from their dashboard.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

