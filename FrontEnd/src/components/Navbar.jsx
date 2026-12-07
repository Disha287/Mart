import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const MARKETPLACE_CATEGORIES = [
    { cat: 'Academic', label: '📚 Academic & Books' },
    { cat: 'Electronics', label: '💻 Electronics & Tech' },
    { cat: 'Fashion', label: '👕 Clothing & Fashion' },
    { cat: 'Food', label: '🍔 Food & Snacks' },
    { cat: 'Birthday & Events', label: '🎂 Birthday & Celebrations' },
    { cat: 'Lifestyle', label: '🏠 Lifestyle & Hostel' },
    { cat: 'Gaming', label: '🎮 Gaming & Sports' },
    { cat: 'Design & Creative', label: '🎨 Design & Creative' },
    { cat: 'Hardware / Technical Help', label: '🔧 Hardware / Tech Support' }
];

export default function Navbar() {
    const { user, cartCount, wishlist, logoutUser } = useApp();
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navRef = useRef(null);
    const toggleRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname, location.search]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                menuOpen &&
                navRef.current &&
                !navRef.current.contains(e.target) &&
                toggleRef.current &&
                !toggleRef.current.contains(e.target)
            ) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [menuOpen]);

    const handleLogout = () => {
        logoutUser();
        setTimeout(() => navigate('/login'), 600);
    };

    const firstName = user
        ? (user.name || (user.email ? user.email.split('@')[0] : 'Student')).split(' ')[0].toUpperCase()
        : '';
    const dashboardPath = user?.role === 'seller' ? '/seller-dashboard' : '/buyer-dashboard';

    return (
        <header className={`header${scrolled ? ' scrolled' : ''}`}>
            <div className="container navbar">
                <Link to="/" className="logo nav-brand">
                    CAMPUS MART<span className="brand-red">.</span>
                </Link>

                <button
                    ref={toggleRef}
                    type="button"
                    className={`mobile-toggle${menuOpen ? ' active' : ''}`}
                    id="mobile-toggle"
                    aria-label="Toggle navigation"
                    onClick={() => setMenuOpen((prev) => !prev)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav ref={navRef} className={`nav-menu${menuOpen ? ' active' : ''}`} id="nav-menu">
                    <Link to="/" className="nav-link">
                        Home
                    </Link>

                    <div className="dropdown">
                        <NavLink
                            to="/marketplace"
                            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                        >
                            Marketplace ▼
                        </NavLink>
                        <div className="dropdown-menu">
                            {MARKETPLACE_CATEGORIES.map((c) => (
                                <Link
                                    key={c.cat}
                                    to={`/marketplace?cat=${encodeURIComponent(c.cat)}`}
                                    className="dropdown-item"
                                >
                                    {c.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <NavLink
                        to="/tuck-shop"
                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    >
                        Tuck Shop
                    </NavLink>
                    <NavLink
                        to="/assignments"
                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    >
                        Academic Help
                    </NavLink>
                    <NavLink
                        to="/donations"
                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    >
                        Donations
                    </NavLink>
                    <NavLink
                        to="/orders"
                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    >
                        Orders
                    </NavLink>
                    <NavLink
                        to="/create-listing"
                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                    >
                        Sell
                    </NavLink>

                    <div className="nav-actions">
                        <Link to="/wishlist" className="nav-icon-btn" title="Wishlist">
                            ❤️{' '}
                            {wishlist.length > 0 && (
                                <span className="badge-count" id="nav-wishlist-badge" style={{ display: 'flex' }}>
                                    {wishlist.length}
                                </span>
                            )}
                        </Link>
                        <Link to="/cart" className="nav-icon-btn" title="Cart">
                            🛒{' '}
                            {cartCount > 0 && (
                                <span className="badge-count" id="nav-cart-badge" style={{ display: 'flex' }}>
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <div id="nav-user-btn">
                            {user ? (
                                <div className="nav-account-lockup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Link
                                        to={dashboardPath}
                                        className="nav-account-badge"
                                        title={`Go to ${user.role === 'seller' ? 'Seller' : 'Buyer'} Dashboard`}
                                        style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            background: 'rgba(23, 23, 23, 0.85)',
                                            border: '1.5px solid var(--accent-red, #ef493c)',
                                            color: '#ffffff',
                                            padding: '0.5rem 1rem',
                                            fontFamily: "var(--font-mono, 'Martian Mono', monospace)",
                                            fontSize: '11px',
                                            letterSpacing: '0.15em',
                                            fontWeight: 700,
                                            textTransform: 'uppercase',
                                            textDecoration: 'none',
                                            whiteSpace: 'nowrap'
                                        }}
                                    >
                                        <span style={{ color: 'var(--accent-red, #ef493c)', fontSize: '10px' }}>●</span>
                                        <span className="nav-account-name" style={{ color: '#ffffff', fontWeight: 700 }}>
                                            {firstName}
                                        </span>
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="nav-account-logout"
                                        title="Logout"
                                        style={{
                                            background: 'var(--ink-primary, #171717)',
                                            border: '1.5px solid rgba(255, 253, 248, 0.35)',
                                            color: '#ffffff',
                                            padding: '0.5rem 0.8rem',
                                            fontFamily: "var(--font-mono, 'Martian Mono', monospace)",
                                            fontSize: '10px',
                                            letterSpacing: '0.15em',
                                            fontWeight: 700,
                                            textTransform: 'uppercase',
                                            cursor: 'pointer',
                                            whiteSpace: 'nowrap'
                                        }}
                                    >
                                        LOGOUT
                                    </button>
                                </div>
                            ) : (
                                <Link
                                    to="/login"
                                    className="btn btn-editorial btn-editorial-primary btn-sm"
                                    style={{
                                        fontFamily: 'var(--font-mono, monospace)',
                                        fontSize: '10.5px',
                                        letterSpacing: '0.18em',
                                        fontWeight: 700,
                                        color: '#ffffff'
                                    }}
                                >
                                    LOGIN // +
                                </Link>
                            )}
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
}

