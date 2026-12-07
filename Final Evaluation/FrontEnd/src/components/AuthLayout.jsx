import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/auth.css';

export default function AuthLayout({ children }) {
    return (
        <div className="auth-page-shell">
            <header className="login-navbar">
                <Link to="/" className="logo nav-brand">
                    CAMPUS MART<span className="brand-red">.</span>
                </Link>
                <Link to="/" className="back-btn">
                    ← Back to Home
                </Link>
            </header>

            <main className="login-container">
                <div className="login-content">
                    <div className="login-info">
                        <h1>
                            Join Campus<span>Mart</span>
                        </h1>
                        <p className="subtitle">
                            Create your account and become a part of your campus marketplace.
                        </p>

                        <div className="feature-list">
                            <div className="feature-card">
                                <div className="feature-icon">👥</div>
                                <div className="feature-text">
                                    <h4>Trusted Campus Community</h4>
                                    <p>Only students from your campus</p>
                                </div>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon">🛍️</div>
                                <div className="feature-text">
                                    <h4>Buy. Sell. Connect.</h4>
                                    <p>Everything you need. All in one place</p>
                                </div>
                            </div>
                            <div className="feature-card">
                                <div className="feature-icon">🛡️</div>
                                <div className="feature-text">
                                    <h4>Secure &amp; Verified</h4>
                                    <p>Safe transactions with verified students</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="login-form-card">{children}</div>
                </div>
            </main>
        </div>
    );
}

