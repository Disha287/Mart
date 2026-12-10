import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { API_BASE, formatCurrency } from '../utils/helpers';

const RAIL_CARDS = [
    {
        id: 'prod_101',
        cat: '01 // ACADEMIC TOOLS',
        condition: 'LIKE NEW',
        img: '/assets/images/products/unsplash_calculator.jpg',
        alt: 'Casio FX-991EX Scientific Calculator',
        title: 'Casio FX-991EX ClassWiz',
        desc: 'High-resolution scientific calculator with dual power solar battery. Perfect for Engineering Mathematics and Physics.',
        priceLabel: 'LISTING PRICE',
        price: '₹850',
        delay: '60ms'
    },
    {
        id: 'prod_102',
        cat: '02 // ACADEMIC TOOLS',
        condition: 'GOOD',
        img: '/assets/images/products/unsplash_1e0102cf079e37ca2e76ba09b47428d6.jpg',
        alt: 'Engineering Graphics Drafting Tool Kit',
        title: 'Engineering Drafter Kit',
        desc: 'Complete first-year engineering kit with mini-drafter, set squares, precision compass, and sheet holder.',
        priceLabel: 'LISTING PRICE',
        price: '₹450',
        delay: '110ms'
    },
    {
        id: 'prod_103',
        cat: '03 // ELECTRONICS',
        condition: 'EXCELLENT',
        img: '/assets/images/products/unsplash_a26afdbeb7d3d73a8bd6d237b34ae67f.jpg',
        alt: 'Dell Latitude Core i5 Laptop',
        title: 'Dell Latitude Core i5',
        desc: '8GB RAM, 256GB SSD, robust battery life. Ready for programming, VS Code, and coursework simulation.',
        priceLabel: 'STARTING BID',
        price: '₹14,500',
        delay: '160ms'
    },
    {
        id: 'prod_104',
        cat: '04 // AUDIO & SOUND',
        condition: 'LIKE NEW',
        img: '/assets/images/products/unsplash_2149c8d4f35a9b1eda9cc4dd288ffac9.jpg',
        alt: 'Boat Rockerz 450 Wireless Headphones',
        title: 'Boat Rockerz 450',
        desc: 'Matte black over-ear bluetooth headphones with HD sound and 15-hour battery life. Used 2 months only.',
        priceLabel: 'LISTING PRICE',
        price: '₹750',
        delay: '210ms'
    },
    {
        id: 'prod_105',
        cat: '05 // CAMPUS APPAREL',
        condition: 'NEW',
        img: '/assets/images/products/unsplash_d4be6a5d4fb91c2253b74298ab0e99aa.jpg',
        alt: 'Campus Fleece Winter Hoodie',
        title: 'Campus Fleece Hoodie',
        desc: 'Navy blue heavyweight fleece hoodie. Super cozy for college library sessions and cold dorm mornings.',
        priceLabel: 'LISTING PRICE',
        price: '₹550',
        delay: '260ms'
    },
    {
        id: 'prod_106',
        cat: '06 // TEXTBOOKS',
        condition: 'GOOD',
        img: '/assets/images/products/unsplash_99314150f350391035b8f0eb96fc95e3.jpg',
        alt: 'CLRS Introduction to Algorithms Textbook',
        title: 'CLRS Algorithms 3rd Ed.',
        desc: 'Standard algorithms textbook for Computer Science coursework, GATE exams, and technical coding interviews.',
        priceLabel: 'LISTING PRICE',
        price: '₹600',
        delay: '310ms'
    }
];

const CATEGORY_TILES = [
    { num: '01', cat: 'Academic', line1: 'BOOKS &', line2: 'STUDY', sub: 'TEXTBOOKS · LAB NOTES · GUIDES', delay: '60ms' },
    { num: '02', cat: 'Electronics', line1: 'ELECTRONICS &', line2: 'TECH', sub: 'CALCULATORS · MONITORS · CORDS', delay: '100ms' },
    { num: '03', cat: 'Lifestyle', line1: 'HOSTEL', line2: 'ESSENTIALS', sub: 'LAMPS · KETTLES · STORAGE', delay: '140ms' },
    { num: '04', cat: 'Fashion', line1: 'CAMPUS', line2: 'FASHION', sub: 'HOODIES · BAGS · ACCESSORIES', delay: '180ms' },
    { num: '05', cat: 'Stationery', line1: 'DESK &', line2: 'STATIONERY', sub: 'NOTEBOOKS · PENS · ART TOOLS', delay: '220ms' },
    { num: '06', cat: 'Gaming', line1: 'SPORTS &', line2: 'LIFESTYLE', sub: 'RACKETS · CYCLES · GEAR', delay: '260ms' }
];

const FAQS = [
    {
        q: 'Who can use Campus Mart?',
        a: 'Campus Mart is designed specifically for university students, faculty, and campus residents. Any student with an institutional email can register, discover items, purchase, negotiate offers, and list products for sale.',
        delay: '60ms'
    },
    {
        q: 'How do I list an item for sale?',
        a: 'Log into your student account and click "List Item" in the navigation bar. Provide product details, select a category, enter price in Indian Rupees (₹), specify condition, and upload photos. Your item goes live immediately on the catalogue.',
        delay: '100ms'
    },
    {
        q: 'How do price offers and auctions work?',
        a: 'For fixed price items, you can submit an offer directly on the product detail page, which the seller can accept or decline in their dashboard. For auction listings, you can enter competitive bids before the timer expires.',
        delay: '140ms'
    },
    {
        q: 'How do student pickups work safely?',
        a: 'Campus Mart listings include seller hostel block locations. Once an order or offer is confirmed, both parties can coordinate handoffs in designated campus zones like library lobbies, cafeteria commons, or hostel gates.',
        delay: '180ms'
    },
    {
        q: 'Can I edit or deactivate my listing later?',
        a: 'Yes. Navigate to "My Listings" from your account menu to edit prices, update condition notes, or remove items once they have been purchased by a classmate.',
        delay: '220ms'
    }
];

function SplitWords({ as: Tag = 'span', text, lines, className = '', ...rest }) {
    let wordIdx = 0;

    if (Array.isArray(lines)) {
        return (
            <Tag className={`split-words ${className}`.trim()} {...rest}>
                {lines.map((line, lineIdx) => {
                    const lineText = typeof line === 'string' ? line : line.text;
                    const suffix = typeof line === 'object' && line ? line.suffix : null;
                    const words = lineText.trim().split(/\s+/).filter(Boolean);
                    return (
                        <React.Fragment key={lineIdx}>
                            {words.map((w, idx) => {
                                const curIdx = wordIdx++;
                                const isLastWordOfLine = idx === words.length - 1;
                                return (
                                    <React.Fragment key={`${lineIdx}-${idx}`}>
                                        <span className="word-span" style={{ '--w-idx': curIdx }}>
                                            {w}
                                            {isLastWordOfLine ? suffix : null}
                                        </span>
                                        {!isLastWordOfLine ? ' ' : ''}
                                    </React.Fragment>
                                );
                            })}
                            {lineIdx < lines.length - 1 ? <br /> : null}
                        </React.Fragment>
                    );
                })}
            </Tag>
        );
    }

    const words = (text || '').trim().split(/\s+/).filter(Boolean);
    return (
        <Tag className={`split-words ${className}`.trim()} {...rest}>
            {words.map((w, idx) => {
                const curIdx = wordIdx++;
                return (
                    <React.Fragment key={idx}>
                        <span className="word-span" style={{ '--w-idx': curIdx }}>
                            {w}
                        </span>
                        {idx < words.length - 1 ? ' ' : ''}
                    </React.Fragment>
                );
            })}
        </Tag>
    );
}

export default function LandingPage() {
    const { user, cartCount, products: localProducts, logoutUser } = useApp();
    const navigate = useNavigate();

    const [feedProducts, setFeedProducts] = useState(() => localProducts.slice(0, 10));
    const [navLight, setNavLight] = useState(false);

    const heroCanvasRef = useRef(null);
    const seasonsCanvasRef = useRef(null);
    const ticketCanvasRef = useRef(null);
    const stageHeroRef = useRef(null);
    const stageArtifactRef = useRef(null);
    const footerRef = useRef(null);
    const railContainerRef = useRef(null);

    useEffect(() => {
        let cancelled = false;
        async function loadFeed() {
            let list = [];
            try {
                const res = await fetch(`${API_BASE}/products`);
                if (res.ok) {
                    const json = await res.json();
                    list = Array.isArray(json) ? json : json && Array.isArray(json.data) ? json.data : [];
                }
            } catch {
                // fallback to local products
            }
            if (!cancelled) {
                setFeedProducts(list.length > 0 ? list.slice(0, 10) : localProducts.slice(0, 10));
            }
        }
        loadFeed();
        return () => {
            cancelled = true;
        };
    }, [localProducts]);

    useEffect(() => {
        let observer = null;

        const verifyPosterLockup = () => {
            document.querySelectorAll('.poster-line').forEach((line) => {
                const chars =
                    parseInt(line.getAttribute('data-chars'), 10) ||
                    line.innerText.replace(/\s+/g, '').length ||
                    10;
                line.style.setProperty('--chars', chars);
                line.style.fontSize = '';
                if (line.scrollWidth > line.clientWidth && line.clientWidth > 0) {
                    const ratio = line.clientWidth / line.scrollWidth;
                    line.style.fontSize = `calc(min(14vw, calc(92vw / (${chars} * 0.44))) * ${ratio.toFixed(2)})`;
                }
            });
        };

        const setupObserver = () => {
            if (observer) observer.disconnect();
            observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('revealed');
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
            );

            document.querySelectorAll('[data-rev], .hero-viewport, .split-words').forEach((el) => {
                if (!el.classList.contains('revealed')) {
                    observer.observe(el);
                }
            });
        };

        const editorialLink = document.getElementById('cm-editorial-css');
        const initAfterCss = () => {
            verifyPosterLockup();
            setupObserver();
        };

        if (!editorialLink || editorialLink.sheet) {
            initAfterCss();
        }

        window.addEventListener('cm:editorial-ready', initAfterCss);
        window.addEventListener('resize', verifyPosterLockup, { passive: true });
        return () => {
            if (observer) observer.disconnect();
            window.removeEventListener('cm:editorial-ready', initAfterCss);
            window.removeEventListener('resize', verifyPosterLockup);
        };
    }, [feedProducts]);

    useEffect(() => {
        let ticking = false;
        const updateNav = () => {
            const heroRect = stageHeroRef.current?.getBoundingClientRect();
            const artifactRect = stageArtifactRef.current?.getBoundingClientRect();
            const footerRect = footerRef.current?.getBoundingClientRect();

            const inHero = heroRect && heroRect.bottom > 70;
            const inArtifact = artifactRect && artifactRect.top <= 70 && artifactRect.bottom >= 70;
            const inFooter = footerRect && footerRect.top <= 70;

            setNavLight(!(inHero || inArtifact || inFooter));
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                requestAnimationFrame(updateNav);
                ticking = true;
            }
        };

        updateNav();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const canvas = heroCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;

        const resize = () => {
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener('resize', resize, { passive: true });

        const strokes = Array.from({ length: 180 }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            len: 16 + Math.random() * 28,
            angle: -0.32 + (Math.random() - 0.5) * 0.25,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.05 + Math.random() * 0.14,
            isRed: Math.random() < 0.12
        }));

        let time = 0;
        const render = () => {
            const rect = canvas.getBoundingClientRect();
            ctx.clearRect(0, 0, rect.width, rect.height);
            time += 0.01;
            for (let i = 0; i < strokes.length; i++) {
                const s = strokes[i];
                const startX = s.x + Math.sin(time + s.phase + i * 0.05) * 5;
                const startY = s.y + Math.cos(time * 0.8 + s.phase) * 3;
                ctx.beginPath();
                ctx.moveTo(startX, startY);
                ctx.lineTo(startX + Math.cos(s.angle) * s.len, startY + Math.sin(s.angle) * s.len);
                ctx.lineWidth = 1.2;
                ctx.strokeStyle = s.isRed
                    ? `rgba(239, 73, 60, ${s.alpha * 1.5})`
                    : `rgba(255, 253, 248, ${s.alpha})`;
                ctx.stroke();
            }
            animId = requestAnimationFrame(render);
        };
        render();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    useEffect(() => {
        const canvas = seasonsCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;

        const resize = () => {
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener('resize', resize, { passive: true });

        const totalLines = 22;
        let time = 0;
        const render = () => {
            const rect = canvas.getBoundingClientRect();
            const w = rect.width;
            const h = rect.height;
            ctx.clearRect(0, 0, w, h);
            time += 0.007;
            const spacing = h / (totalLines + 1);

            for (let i = 1; i <= totalLines; i++) {
                const baseY = i * spacing;
                const isRed = i % 5 === 0;
                ctx.beginPath();
                ctx.lineWidth = isRed ? 2 : 1;
                ctx.strokeStyle = isRed ? 'rgba(239, 73, 60, 0.75)' : 'rgba(23, 23, 23, 0.16)';
                const segments = 26;
                for (let j = 0; j <= segments; j++) {
                    const x = (j / segments) * w;
                    const y =
                        baseY +
                        Math.sin(j * 0.28 + time + i * 0.25) * 22 +
                        Math.sin(j * 0.12 - time * 0.6 + i * 0.18) * 14;
                    if (j === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
            animId = requestAnimationFrame(render);
        };
        render();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    useEffect(() => {
        const canvas = ticketCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        const draw = () => {
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const rect = canvas.getBoundingClientRect();
            const w = rect.width;
            const h = rect.height;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#efe9dc';
            ctx.fillRect(0, 0, w, h);

            ctx.strokeStyle = 'rgba(23, 23, 23, 0.08)';
            ctx.lineWidth = 1;
            const step = 18;
            for (let x = 0; x < w; x += step) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, h);
                ctx.stroke();
            }
            for (let y = 0; y < h; y += step) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }

            ctx.save();
            ctx.translate(w / 2, h / 2);
            ctx.strokeStyle = '#171717';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(-36, -36, 72, 72);
            ctx.rotate(Math.PI / 4);
            ctx.strokeStyle = '#ef493c';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(-28, -28, 56, 56);
            ctx.beginPath();
            ctx.arc(0, 0, 6, 0, Math.PI * 2);
            ctx.fillStyle = '#171717';
            ctx.fill();
            ctx.restore();

            const drawCrosshair = (x, y) => {
                ctx.strokeStyle = '#ef493c';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(x - 5, y);
                ctx.lineTo(x + 5, y);
                ctx.moveTo(x, y - 5);
                ctx.lineTo(x, y + 5);
                ctx.stroke();
            };
            drawCrosshair(14, 14);
            drawCrosshair(w - 14, 14);
            drawCrosshair(14, h - 14);
            drawCrosshair(w - 14, h - 14);
        };

        draw();
        window.addEventListener('resize', draw, { passive: true });
        return () => window.removeEventListener('resize', draw);
    }, []);

    const handleRailScroll = () => {
        const el = railContainerRef.current;
        if (!el) return;
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 0) {
            const pct = (el.scrollLeft / maxScroll) * 100;
            document.documentElement.style.setProperty('--rail-progress', `${pct.toFixed(1)}%`);
        }
    };

    const firstName = user
        ? (user.name || (user.email ? user.email.split('@')[0] : 'Student')).split(' ')[0].toUpperCase()
        : '';
    const dashboardPath = user?.role === 'seller' ? '/seller-dashboard' : '/buyer-dashboard';

    return (
        <>
            <header className={`editorial-nav${navLight ? ' nav-scrolled-light' : ''}`} id="main-nav" role="banner">
                <Link to="/" className="nav-brand" aria-label="Campus Mart Home" data-rev="" style={{ '--d': '30ms' }}>
                    CAMPUS MART<span className="brand-red">.</span>
                </Link>

                <nav aria-label="Main Navigation">
                    <ul className="nav-links">
                        <li data-rev="" style={{ '--d': '60ms' }}><a href="#stage-rail" className="nav-link">EXPLORE</a></li>
                        <li data-rev="" style={{ '--d': '90ms' }}><a href="#category-directory" className="nav-link">CATEGORIES</a></li>
                        <li data-rev="" style={{ '--d': '120ms' }}><Link to="/create-listing" className="nav-link">SELL AN ITEM</Link></li>
                        <li data-rev="" style={{ '--d': '150ms' }}><Link to="/my-listings" className="nav-link">MY LISTINGS</Link></li>
                        <li data-rev="" style={{ '--d': '180ms' }}><Link to="/marketplace" className="nav-link">CATALOGUE</Link></li>
                    </ul>
                </nav>

                <div className="nav-actions">
                    <Link to="/cart" className="btn-editorial btn-editorial-outline" aria-label="Cart" data-rev="" style={{ '--d': '210ms' }}>
                        CART{' '}
                        {cartCount > 0 && (
                            <span id="nav-cart-badge" style={{ color: 'var(--accent-red)', marginLeft: '4px' }}>
                                ({cartCount})
                            </span>
                        )}
                    </Link>
                    <Link to="/create-listing" className="btn-editorial btn-editorial-primary" data-rev="" style={{ '--d': '240ms' }}>
                        LIST ITEM // +
                    </Link>
                    <div id="nav-user-btn" data-rev="" style={{ '--d': '270ms' }}>
                        {user ? (
                            <div className="nav-account-lockup" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Link
                                    to={dashboardPath}
                                    className="nav-account-badge"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        background: 'rgba(255, 253, 248, 0.15)',
                                        border: '1.5px solid var(--accent-red, #ef493c)',
                                        color: '#ffffff',
                                        padding: '0.5rem 1rem',
                                        fontFamily: "var(--font-mono, 'Martian Mono', monospace)",
                                        fontSize: '11px',
                                        letterSpacing: '0.15em',
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    <span style={{ color: 'var(--accent-red, #ef493c)', fontSize: '10px' }}>●</span>
                                    <span className="nav-account-name">{firstName}</span>
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => {
                                        logoutUser();
                                        setTimeout(() => navigate('/login'), 600);
                                    }}
                                    className="nav-account-logout"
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
                                        cursor: 'pointer'
                                    }}
                                >
                                    LOGOUT
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="btn-editorial btn-editorial-outline">
                                LOGIN
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            <section ref={stageHeroRef} className="scroll-stage stage-hero" id="stage-hero" aria-label="Campus Mart Hero Stage">
                <div className="sticky-viewport hero-viewport">
                    <canvas ref={heroCanvasRef} id="hero-canvas" aria-hidden="true"></canvas>

                    <div className="hero-center-box">
                        <div className="poster-lockup" id="poster-lockup">
                            <SplitWords
                                text="THE STUDENT MARKETPLACE"
                                className="poster-line poster-line-sub font-display"
                                data-chars="23"
                                style={{ '--chars': 23 }}
                            />
                            <h1 className="poster-line poster-line-main font-display split-words" data-chars="11" style={{ '--chars': 11 }}>
                                <span className="word-span" style={{ '--w-idx': 0 }}>CAMPUS</span>{' '}
                                <span className="word-span" style={{ '--w-idx': 1 }}>
                                    MART<span className="dot">.</span>
                                </span>
                            </h1>
                        </div>

                        <div className="hero-subrow">
                            <SplitWords
                                as="p"
                                text="A university catalogue and peer exchange. Discover study essentials, tools, and dorm gear circulated across campus."
                                className="hero-copy"
                                data-rev=""
                                style={{ '--d': '100ms' }}
                            />
                            <div className="hero-ctas">
                                <a href="#stage-rail" className="btn-editorial btn-editorial-primary" data-rev="" style={{ '--d': '150ms' }}>
                                    EXPLORE THE MARKET // ↓
                                </a>
                                <Link to="/create-listing" className="btn-editorial btn-editorial-outline" data-rev="" style={{ '--d': '200ms' }}>
                                    LIST AN ITEM
                                </Link>
                            </div>
                        </div>
                    </div>

                    <footer className="hero-footer-meta">
                        <span data-rev="" style={{ '--d': '60ms' }}>STUDENT-POWERED</span>
                        <span data-rev="" style={{ '--d': '120ms' }}>BUY · SELL · REUSE</span>
                        <span data-rev="" style={{ '--d': '180ms' }}>CAMPUS EDITION / 001</span>
                    </footer>
                </div>
            </section>

            <section className="scroll-stage stage-manifesto" id="stage-manifesto" aria-label="Campus Mart Manifesto">
                <div className="sticky-viewport manifesto-viewport">
                    <div className="manifesto-container">
                        <span className="tag-label font-mono" style={{ marginBottom: '2rem', '--d': '40ms' }} data-rev="">
                            MANIFESTO // VOL. 01
                        </span>

                        <div className="manifesto-quote-wrapper" id="manifesto-box">
                            <h2 className="manifesto-sentence font-display" id="manifesto-text">
                                GOOD FINDS SHOULD TRAVEL ACROSS CAMPUS<span className="accent-mark">.</span>
                            </h2>
                        </div>

                        <SplitWords
                            as="p"
                            text="From semester textbooks to dorm appliances, Campus Mart gives useful things a second life within the student community."
                            className="manifesto-subtext"
                            data-rev=""
                            style={{ '--d': '80ms' }}
                        />

                        <div className="manifesto-principles">
                            <div className="principle-item" data-rev="" style={{ '--d': '120ms' }}>
                                <span className="principle-num font-mono">01 — DISCOVER MORE</span>
                                <h3 className="principle-title font-display">LOCAL CIRCULATION</h3>
                                <p className="principle-desc">
                                    Find textbooks, dorm electronics, and lab equipment without leaving your university grounds.
                                </p>
                            </div>
                            <div className="principle-item" data-rev="" style={{ '--d': '160ms' }}>
                                <span className="principle-num font-mono">02 — SPEND SMARTER</span>
                                <h3 className="principle-title font-display">FAIR PEER PRICING</h3>
                                <p className="principle-desc">
                                    Cut retail markup by buying directly from peers who finished the coursework before you.
                                </p>
                            </div>
                            <div className="principle-item" data-rev="" style={{ '--d': '200ms' }}>
                                <span className="principle-num font-mono">03 — REUSE BETTER</span>
                                <h3 className="principle-title font-display">ZERO WASTE LIVING</h3>
                                <p className="principle-desc">
                                    Pass durable tools forward to the incoming batch instead of sending them to landfill.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="scroll-stage stage-rail" id="stage-rail" aria-label="The Campus Edit Horizontal Catalogue">
                <div className="sticky-viewport rail-viewport">
                    <header className="rail-header">
                        <div>
                            <span className="tag-label font-mono" data-rev="" style={{ '--d': '40ms' }}>CURATED INVENTORY</span>
                            <SplitWords as="h2" text="THE CAMPUS EDIT" className="rail-title font-display" data-rev="" style={{ '--d': '80ms' }} />
                        </div>
                        <div className="font-mono" style={{ fontSize: '10.5px', letterSpacing: '0.18em', color: 'var(--ink-muted)', textAlign: 'right', '--d': '120ms' }} data-rev="">
                            OBJECTS FOR EVERYDAY STUDENT LIFE<br />
                            <Link to="/marketplace" style={{ color: 'var(--accent-red)', fontWeight: 700, textDecoration: 'underline' }}>
                                VIEW ALL PRODUCTS // →
                            </Link>
                        </div>
                    </header>

                    <div ref={railContainerRef} className="rail-track-container" onScroll={handleRailScroll}>
                        <div className="rail-track" id="rail-track">
                            {RAIL_CARDS.map((card) => (
                                <article key={card.id} className="catalog-card" data-id={card.id} data-rev="" style={{ '--d': card.delay }}>
                                    <div className="card-top-meta">
                                        <span className="card-cat-badge font-mono">{card.cat}</span>
                                        <span className="card-condition-badge font-mono">{card.condition}</span>
                                    </div>
                                    <div className="card-plate">
                                        <img src={card.img} alt={card.alt} loading="lazy" />
                                    </div>
                                    <div>
                                        <h3 className="card-title">{card.title}</h3>
                                        <p className="card-desc">{card.desc}</p>
                                    </div>
                                    <div className="card-footer">
                                        <div className="card-price-block">
                                            <span className="card-price-label">{card.priceLabel}</span>
                                            <span className="card-price-value">{card.price}</span>
                                        </div>
                                        <Link to={`/product?id=${card.id}`} className="card-action-btn font-mono" aria-label={`Inspect ${card.title}`}>
                                            INSPECT // →
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    <footer className="rail-footer">
                        <span className="font-mono" style={{ fontSize: '10.5px', letterSpacing: '0.18em', color: 'var(--ink-muted)' }}>
                            SCROLL TO TRANSLATE
                        </span>
                        <div className="rail-progress-bar">
                            <div className="rail-progress-fill"></div>
                        </div>
                        <span className="font-mono" style={{ fontSize: '10.5px', letterSpacing: '0.18em', color: 'var(--accent-red)', fontWeight: 700 }}>
                            6 VERIFIED EDITS
                        </span>
                    </footer>
                </div>
            </section>

            <section ref={stageArtifactRef} className="scroll-stage stage-artifact" id="stage-artifact" aria-label="Marketplace Listing Artifact">
                <div className="sticky-viewport artifact-viewport">
                    <div className="artifact-grid">
                        <div className="artifact-left">
                            <span className="tag-label tag-label-dark font-mono" data-rev="" style={{ '--d': '40ms' }}>
                                FROM STUDENT TO STUDENT
                            </span>
                            <SplitWords
                                as="h2"
                                className="artifact-headline font-display"
                                data-rev=""
                                style={{ '--d': '80ms' }}
                                lines={[
                                    'GIVE GOOD',
                                    'THINGS',
                                    { text: 'A NEXT LIFE', suffix: <span className="accent-dot">.</span> }
                                ]}
                            />
                            <SplitWords
                                as="p"
                                text="Your unused essentials could be someone else's perfect find. Circulate your items with verified student provenance and direct dorm handoff."
                                className="artifact-copy"
                                data-rev=""
                                style={{ '--d': '120ms' }}
                            />
                            <div>
                                <Link to="/create-listing" className="btn-editorial btn-editorial-primary" data-rev="" style={{ '--d': '160ms' }}>
                                    SELL SOMETHING // +
                                </Link>
                            </div>
                        </div>

                        <div className="artifact-right">
                            <div className="listing-ticket" id="listing-ticket">
                                <header className="ticket-header">
                                    <div>
                                        <span className="tag-label font-mono" style={{ display: 'block', marginBottom: '2px' }}>
                                            AUTHENTIC RECORD
                                        </span>
                                        <h3 className="ticket-brand">CAMPUS MART / ISSUE SPEC</h3>
                                    </div>
                                    <span className="ticket-serial font-mono" id="ticket-serial">
                                        REF #CM-2026-X88
                                    </span>
                                </header>

                                <div className="ticket-body">
                                    <div className="ticket-plate">
                                        <canvas ref={ticketCanvasRef} id="ticket-canvas"></canvas>
                                    </div>

                                    <div className="ticket-cues-list">
                                        <div className="cue-item cue-active"><span className="cue-dot"></span><span>01 // DORM ORIGIN VERIFIED</span></div>
                                        <div className="cue-item cue-active"><span className="cue-dot"></span><span>02 // COURSE SYLLABUS MATCHED</span></div>
                                        <div className="cue-item cue-active"><span className="cue-dot"></span><span>03 // STUDENT PRICE PROTECTED</span></div>
                                        <div className="cue-item cue-active"><span className="cue-dot"></span><span>04 // CAMPUS HANDOFF PROTOCOL READY</span></div>
                                    </div>

                                    <div className="ticket-meter-track">
                                        <div className="ticket-meter-fill"></div>
                                    </div>

                                    <div className="ticket-perforation"></div>

                                    <div className="ticket-foot-rows">
                                        <div className="ticket-foot-row">
                                            <label>LOT NUMBER</label>
                                            <span>#CM-2026-X88</span>
                                        </div>
                                        <div className="ticket-foot-row">
                                            <label>TEST RESULT</label>
                                            <span className="val-red" style={{ color: '#15803d' }}>PASSED · 98.4% AUTH</span>
                                        </div>
                                        <div className="ticket-foot-row">
                                            <label>SOWING WINDOW</label>
                                            <span>SEMESTER 01 · ACTIVE</span>
                                        </div>
                                    </div>
                                </div>

                                <footer className="ticket-footer-status">
                                    <span className="font-mono" style={{ color: 'var(--ink-muted)' }}>CAMPUS AUTHENTIC</span>
                                    <span className="ticket-status-pill font-mono">CAMPUS VERIFIED // SPEC 001</span>
                                </footer>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="scroll-stage stage-seasons" id="stage-seasons" aria-label="Campus Seasons Cycle">
                <div className="sticky-viewport seasons-viewport">
                    <canvas ref={seasonsCanvasRef} id="seasons-canvas" aria-hidden="true"></canvas>

                    <div className="seasons-content">
                        <span className="tag-label font-mono" style={{ marginBottom: '1.5rem', '--d': '40ms' }} data-rev="">
                            CYCLE OF COMMERCE
                        </span>

                        <SplitWords
                            as="h2"
                            className="seasons-headline font-display"
                            data-rev=""
                            style={{ '--d': '80ms' }}
                            lines={[
                                'EVERY SEMESTER.',
                                { text: 'NEW DISCOVERIES', suffix: <span className="accent-mark">.</span> }
                            ]}
                        />

                        <div className="seasons-chapters-grid">
                            <article className="season-chapter chapter-active" data-rev="" style={{ '--d': '120ms' }}>
                                <span className="chapter-number">CHAPTER 01</span>
                                <h3 className="chapter-title">FIND YOUR ESSENTIALS</h3>
                                <p className="chapter-desc">
                                    Discover textbooks, lab tools, and everyday items that make student life easier and more affordable.
                                </p>
                            </article>

                            <article className="season-chapter" data-rev="" style={{ '--d': '160ms' }}>
                                <span className="chapter-number">CHAPTER 02</span>
                                <h3 className="chapter-title">MAKE ROOM FOR MORE</h3>
                                <p className="chapter-desc">
                                    Sell useful tools you no longer need and give another classmate a great find before the break.
                                </p>
                            </article>

                            <article className="season-chapter" data-rev="" style={{ '--d': '200ms' }}>
                                <span className="chapter-number">CHAPTER 03</span>
                                <h3 className="chapter-title">KEEP THE CIRCLE MOVING</h3>
                                <p className="chapter-desc">
                                    Make smarter purchases, reduce university waste, and keep good things circulating every academic term.
                                </p>
                            </article>
                        </div>
                    </div>

                    <footer
                        style={{
                            position: 'relative',
                            zIndex: 2,
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10.5px',
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                            color: 'var(--ink-muted)',
                            borderTop: '1px solid var(--ink-hairline)',
                            paddingTop: '1rem'
                        }}
                    >
                        <span>SEMESTER TRANSITION ENGINE</span>
                        <span>CAMPUS NETWORK // EST. 2026</span>
                    </footer>
                </div>
            </section>

            <section className="normal-flow-section category-directory-section" id="category-directory">
                <div className="section-head">
                    <div>
                        <span className="tag-label font-mono" data-rev="" style={{ '--d': '40ms' }}>EXPLORE INVENTORY</span>
                        <SplitWords as="h2" text="SHOP BY CATEGORY" className="section-title" data-rev="" style={{ '--d': '80ms' }} />
                    </div>
                    <Link
                        to="/marketplace"
                        className="font-mono"
                        style={{ fontSize: '10.5px', letterSpacing: '0.18em', fontWeight: 700, color: 'var(--accent-red)', '--d': '120ms' }}
                        data-rev=""
                    >
                        ALL CATEGORIES // →
                    </Link>
                </div>

                <div className="category-tiles-grid">
                    {CATEGORY_TILES.map((tile) => (
                        <Link
                            key={tile.num}
                            to={`/marketplace?cat=${encodeURIComponent(tile.cat)}`}
                            className="category-tile"
                            data-rev=""
                            style={{ '--d': tile.delay }}
                        >
                            <span className="tile-number">{tile.num}</span>
                            <h3 className="tile-name">
                                {tile.line1}<br />{tile.line2}
                            </h3>
                            <div className="tile-bottom">
                                <span className="tile-cat-count">{tile.sub}</span>
                                <span className="tile-arrow">→</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="normal-flow-section recent-listings-section" id="fresh-on-campus">
                <div className="section-head">
                    <div>
                        <span className="tag-label font-mono" data-rev="" style={{ '--d': '40ms' }}>REAL-TIME FEED</span>
                        <SplitWords as="h2" text="FRESH ON CAMPUS" className="section-title" data-rev="" style={{ '--d': '80ms' }} />
                    </div>
                    <div className="font-mono" style={{ fontSize: '10.5px', letterSpacing: '0.18em', color: 'var(--ink-muted)', '--d': '120ms' }} data-rev="">
                        PEER EXCHANGE LISTINGS
                    </div>
                </div>

                <div className="editorial-table-container" data-rev="" style={{ '--d': '140ms' }}>
                    <table className="editorial-table" aria-label="Fresh Listings Table">
                        <thead>
                            <tr>
                                <th style={{ width: '38%' }}>ITEM</th>
                                <th style={{ width: '22%' }}>CATEGORY</th>
                                <th style={{ width: '15%' }}>CONDITION</th>
                                <th style={{ width: '15%' }}>PRICE</th>
                                <th style={{ width: '10%' }}>STATUS</th>
                            </tr>
                        </thead>
                        <tbody id="fresh-campus-table-body">
                            {feedProducts.length === 0 ? (
                                <tr>
                                    <td colSpan={5} style={{ textAlign: 'center', padding: '2.5rem' }} className="font-mono">
                                        NO ACTIVE LISTINGS REGISTERED
                                    </td>
                                </tr>
                            ) : (
                                feedProducts.map((p, idx) => {
                                    const id = p._id || p.id;
                                    const title = p.name || p.title || 'Campus Item';
                                    const isBidding = p.listingType === 'bidding';
                                    return (
                                        <tr
                                            key={id}
                                            onClick={() => navigate(`/product?id=${id}`)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    navigate(`/product?id=${id}`);
                                                }
                                            }}
                                            tabIndex={0}
                                            role="button"
                                            aria-label={`View ${title}`}
                                            data-rev=""
                                            style={{ '--d': `${idx * 40 + 40}ms` }}
                                        >
                                            <td className="td-product-name">{title}</td>
                                            <td className="font-mono" style={{ fontSize: '10.5px', letterSpacing: '0.18em', color: 'var(--ink-muted)' }}>
                                                {p.category || 'General'}
                                            </td>
                                            <td className="font-mono" style={{ fontSize: '10.5px', letterSpacing: '0.18em' }}>
                                                {p.condition || 'Good'}
                                            </td>
                                            <td className="td-price">{formatCurrency(p.price)}</td>
                                            <td>
                                                {isBidding ? (
                                                    <span className="status-badge-inline status-badge-bidding">AUCTION</span>
                                                ) : (
                                                    <span className="status-badge-inline status-badge-available">AVAILABLE</span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="normal-flow-section faq-section" id="faq">
                <div className="section-head">
                    <div>
                        <span className="tag-label font-mono" data-rev="" style={{ '--d': '40ms' }}>CAMPUS GUIDE</span>
                        <SplitWords as="h2" text="FREQUENTLY ASKED" className="section-title" data-rev="" style={{ '--d': '80ms' }} />
                    </div>
                    <div className="font-mono" style={{ fontSize: '10.5px', letterSpacing: '0.18em', color: 'var(--ink-muted)', '--d': '120ms' }} data-rev="">
                        ANSWERS TO COMMON QUESTIONS
                    </div>
                </div>

                <div className="faq-accordion">
                    {FAQS.map((item) => (
                        <details key={item.q} className="faq-item" data-rev="" style={{ '--d': item.delay }}>
                            <summary className="faq-summary">{item.q}</summary>
                            <div className="faq-content">{item.a}</div>
                        </details>
                    ))}
                </div>
            </section>

            <footer ref={footerRef} className="editorial-footer" role="contentinfo">
                <div className="footer-top">
                    <div>
                        <h2 className="footer-brand font-display" data-rev="" style={{ '--d': '40ms' }}>
                            CAMPUS MART<span>.</span>
                        </h2>
                        <p className="footer-desc" data-rev="" style={{ '--d': '80ms' }}>
                            The university marketplace built for students. Discover curated items, sell what you&apos;ve outgrown, and keep quality objects circulating across campus.
                        </p>
                    </div>

                    <div>
                        <h3 className="footer-col-title font-mono" data-rev="" style={{ '--d': '100ms' }}>EXPLORE</h3>
                        <ul className="footer-links font-mono">
                            <li data-rev="" style={{ '--d': '120ms' }}><a href="#stage-rail" className="footer-link">The Campus Edit</a></li>
                            <li data-rev="" style={{ '--d': '140ms' }}><Link to="/marketplace" className="footer-link">Full Catalogue</Link></li>
                            <li data-rev="" style={{ '--d': '160ms' }}><a href="#fresh-on-campus" className="footer-link">Recent Listings</a></li>
                            <li data-rev="" style={{ '--d': '180ms' }}><a href="#category-directory" className="footer-link">Categories</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="footer-col-title font-mono" data-rev="" style={{ '--d': '120ms' }}>STUDENT ACTIONS</h3>
                        <ul className="footer-links font-mono">
                            <li data-rev="" style={{ '--d': '140ms' }}><Link to="/create-listing" className="footer-link">List an Item</Link></li>
                            <li data-rev="" style={{ '--d': '160ms' }}><Link to="/my-listings" className="footer-link">My Listings</Link></li>
                            <li data-rev="" style={{ '--d': '180ms' }}><Link to="/cart" className="footer-link">Cart &amp; Checkout</Link></li>
                            <li data-rev="" style={{ '--d': '200ms' }}><Link to="/orders" className="footer-link">Orders</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="footer-col-title font-mono" data-rev="" style={{ '--d': '140ms' }}>ACCOUNT</h3>
                        <ul className="footer-links font-mono">
                            <li data-rev="" style={{ '--d': '160ms' }}><Link to="/login" className="footer-link">Sign In</Link></li>
                            <li data-rev="" style={{ '--d': '180ms' }}><Link to="/signup" className="footer-link">Create Account</Link></li>
                            <li data-rev="" style={{ '--d': '200ms' }}><Link to="/contact" className="footer-link">Support &amp; Desk</Link></li>
                            <li data-rev="" style={{ '--d': '220ms' }}><Link to="/reviews" className="footer-link">Community Reviews</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 CAMPUS MART // ALL RIGHTS RESERVED</span>
                    <span>BUILT FOR UNIVERSITY LIFE · ZERO PLASTIC · LOCAL CIRCULATION</span>
                </div>
            </footer>
        </>
    );
}

