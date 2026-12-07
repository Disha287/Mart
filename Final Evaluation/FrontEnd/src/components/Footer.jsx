import React from 'react';
import { Link } from 'react-router-dom';

const WHY_ITEMS = [
    {
        icon: '🎓',
        title: 'Campus Focused',
        desc: 'Built specifically for university students with verified college credentials and hostel delivery.'
    },
    {
        icon: '⚡',
        title: 'Easy Buying & Selling',
        desc: 'List your items in 60 seconds with fixed pricing or real-time campus bidding system.'
    },
    {
        icon: '💬',
        title: 'Direct Communication',
        desc: 'Instantly connect with student sellers on WhatsApp with pre-filled product order messages.'
    },
    {
        icon: '🌟',
        title: 'Student Services',
        desc: 'Hire peer experts for project assistance, design, technical troubleshooting, and tutoring.'
    }
];

export default function Footer({ offersView }) {
    const offersUrl = offersView ? `/offers?view=${offersView}` : '/offers';

    return (
        <>
            <section className="section" style={{ backgroundColor: '#171B26', color: 'var(--neutral-white)' }}>
                <div className="container">
                    <div className="section-title-wrap" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                        <span
                            className="section-subtitle"
                            style={{
                                color: 'var(--accent-orange)',
                                fontSize: '0.85rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}
                        >
                            Built For Students
                        </span>
                        <h2
                            className="section-title"
                            style={{ color: 'var(--neutral-white)', marginTop: '0.5rem', fontSize: '2rem' }}
                        >
                            Why Choose CampusMart?
                        </h2>
                    </div>

                    <div className="grid grid-cols-4" style={{ gap: '1.5rem' }}>
                        {WHY_ITEMS.map((item) => (
                            <div
                                key={item.title}
                                style={{
                                    padding: '1.5rem',
                                    background: '#1E2332',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255,255,255,0.05)'
                                }}
                            >
                                <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                                <h3 style={{ fontSize: '1.1rem', color: 'var(--neutral-white)', marginBottom: '0.5rem' }}>
                                    {item.title}
                                </h3>
                                <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.6 }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <footer className="footer" style={{ backgroundColor: '#171B26', borderTop: 'none', paddingTop: '4rem', paddingBottom: '2rem' }}>
                <div className="container">
                    <div
                        className="footer-grid"
                        style={{ gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '2rem', marginBottom: '3rem', textAlign: 'left' }}
                    >
                        <div className="footer-brand">
                            <h3 style={{ color: '#FFFFFF', fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>
                                <Link to="/" style={{ color: '#FFFFFF', textDecoration: 'none' }}>
                                    CampusMart
                                </Link>
                            </h3>
                            <p className="footer-desc" style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '250px' }}>
                                Your ultimate student-to-student marketplace. Buy, sell, and connect with your campus community instantly.
                            </p>
                        </div>

                        <div>
                            <h4 className="footer-title" style={{ color: '#FFFFFF', fontSize: '1rem', marginBottom: '1.25rem' }}>
                                Quick Links
                            </h4>
                            <ul
                                className="footer-links"
                                style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                            >
                                <li><Link to="/" style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem' }}>Home</Link></li>
                                <li><Link to="/marketplace" style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem' }}>Marketplace</Link></li>
                                <li><Link to="/services" style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem' }}>Services</Link></li>
                                <li><Link to={offersUrl} style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem' }}>Offers</Link></li>
                                <li><Link to="/contact" style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem' }}>Contact</Link></li>
                                <li><Link to="/services?cat=Design%20%26%20Creative" style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem' }}>Design</Link></li>
                                <li><Link to="/showcase" style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem', textTransform: 'uppercase' }}>CLIENT SHOW CASE</Link></li>
                                <li><Link to="/reviews" style={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.9rem', textTransform: 'uppercase' }}>REVIEWS</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="footer-title" style={{ color: '#FFFFFF', fontSize: '1rem', marginBottom: '1.25rem' }}>
                                Contact Us
                            </h4>
                            <ul
                                className="footer-links"
                                style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}
                            >
                                <li style={{ display: 'flex', gap: '0.5rem', color: '#94A3B8', fontSize: '0.9rem', alignItems: 'flex-start' }}>
                                    <span style={{ color: '#EF4444' }}>📍</span>
                                    <Link to="/contact" style={{ color: '#94A3B8', textDecoration: 'none' }}>
                                        CampusMart, Sec-82, SAS Nagar, Punjab
                                    </Link>
                                </li>
                                <li style={{ display: 'flex', gap: '0.5rem', color: '#94A3B8', fontSize: '0.9rem', alignItems: 'center' }}>
                                    <span>📞</span>
                                    <a href="tel:+919876543210" style={{ color: '#94A3B8', textDecoration: 'none' }}>
                                        (+91) 98765-XXXXX
                                    </a>
                                </li>
                                <li style={{ display: 'flex', gap: '0.5rem', color: '#94A3B8', fontSize: '0.9rem', alignItems: 'center' }}>
                                    <span>✉️</span>
                                    <a href="mailto:contact@campusmart.com" style={{ color: '#94A3B8', textDecoration: 'none' }}>
                                        contact@campusmart.com
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="footer-title" style={{ color: '#FFFFFF', fontSize: '1rem', marginBottom: '1.25rem' }}>
                                Follow Us
                            </h4>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook" style={{ width: '32px', height: '32px', background: '#334155', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', textDecoration: 'none', fontSize: '0.85rem' }}>f</a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram" style={{ width: '32px', height: '32px', background: '#334155', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', textDecoration: 'none', fontSize: '0.85rem' }}>ig</a>
                                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" title="Pinterest" style={{ width: '32px', height: '32px', background: '#334155', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', textDecoration: 'none', fontSize: '0.85rem' }}>p</a>
                                <a href="https://github.com/Disha287/Mart" target="_blank" rel="noopener noreferrer" title="GitHub" style={{ width: '32px', height: '32px', background: '#334155', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', textDecoration: 'none', fontSize: '0.85rem' }}>h</a>
                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem', textAlign: 'left' }}>
                        <p style={{ color: '#64748B', fontSize: '0.85rem', margin: 0 }}>
                            © 2025 CampusMart. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}

