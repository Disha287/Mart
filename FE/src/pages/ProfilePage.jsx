import React, { useEffect, useState } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import { useApp } from '../context/AppContext';

const DEFAULT_PROFILE = {
    name: 'Student Name',
    college: 'Campus Institute of Tech',
    role: 'buyer',
    trustScore: 95
};

function getInitialFields(account) {
    return {
        name: account?.name || '',
        phone: account?.phone || '',
        college: account?.college || ''
    };
}

export default function ProfilePage() {
    const { user, users, updateUserProfile } = useApp();
    const activeUser = user || users[0];

    const initialFields = getInitialFields(activeUser);
    const [name, setName] = useState(initialFields.name);
    const [phone, setPhone] = useState(initialFields.phone);
    const [college, setCollege] = useState(initialFields.college);

    useEffect(() => {
        if (activeUser) {
            const fields = getInitialFields(activeUser);
            setName(fields.name);
            setPhone(fields.phone);
            setCollege(fields.college);
        }
    }, [activeUser]);

    const handleSubmit = (e) => {
        e.preventDefault();
        updateUserProfile({
            name: name.trim(),
            phone: phone.trim(),
            college: college.trim()
        });
    };

    return (
        <div style={{ backgroundColor: 'var(--neutral-bg)' }}>
            <Navbar />

            <div style={{ backgroundColor: 'var(--primary-charcoal)', color: 'var(--neutral-white)', padding: '2.5rem 0', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '2rem', color: 'var(--neutral-white)' }}>👤 Student Profile &amp; Trust Score</h1>
                    <p style={{ color: '#94A3B8' }}>Verified college credentials &amp; transaction history</p>
                </div>
            </div>

            <main className="section">
                <div className="container" style={{ maxWidth: '680px' }}>
                    <div className="card" style={{ padding: '2.5rem', borderTop: '5px solid var(--secondary-blue)' }}>
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1.5rem',
                                marginBottom: '2rem',
                                paddingBottom: '1.5rem',
                                borderBottom: '1px solid var(--neutral-border)'
                            }}
                        >
                            <div
                                aria-hidden="true"
                                style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: 'var(--radius-full)',
                                    background: 'var(--secondary-blue-light)',
                                    color: 'var(--secondary-blue)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2.5rem',
                                    fontWeight: 700
                                }}
                            >
                                👤
                            </div>
                            <div>
                                <h2 style={{ fontSize: '1.5rem' }} id="prof-display-name">
                                    {activeUser?.name || DEFAULT_PROFILE.name}
                                </h2>
                                <div style={{ color: 'var(--neutral-text-muted)', fontSize: '0.9rem' }} id="prof-display-college">
                                    {activeUser?.college || DEFAULT_PROFILE.college}
                                </div>
                                <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    <span className="badge-tag badge-fixed" id="prof-display-role" style={{ position: 'static' }}>
                                        {(activeUser?.role || DEFAULT_PROFILE.role).toUpperCase()}
                                    </span>
                                    <span className="trust-badge" id="prof-display-trust">
                                        🛡️ Trust Score: {activeUser?.trustScore || DEFAULT_PROFILE.trustScore}/100
                                    </span>
                                </div>
                            </div>
                        </div>

                        <form id="profile-edit-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label" htmlFor="prof-name">Full Name</label>
                                <input
                                    type="text"
                                    id="prof-name"
                                    className="form-control"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="prof-email">Campus Email</label>
                                    <input
                                        type="email"
                                        id="prof-email"
                                        className="form-control"
                                        value={activeUser?.email || ''}
                                        disabled
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="prof-phone">WhatsApp Phone</label>
                                    <input
                                        type="tel"
                                        id="prof-phone"
                                        className="form-control"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label" htmlFor="prof-college">College / Department / Branch</label>
                                <input
                                    type="text"
                                    id="prof-college"
                                    className="form-control"
                                    value={college}
                                    onChange={(e) => setCollege(e.target.value)}
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: '1rem' }}>
                                💾 Save Profile Changes
                            </button>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

