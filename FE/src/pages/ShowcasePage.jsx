import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

const SHOWCASE_ITEMS = [
    {
        category: 'design',
        gradient: 'linear-gradient(135deg, #FF6B6B, #556270)',
        emoji: '🎨',
        badge: 'Design & Creative',
        badgeBg: '#FFF1EB',
        badgeColor: '#F97316',
        meta: 'Fest 2026',
        title: 'College Tech Fest 2026 - Branding & UI Kit',
        desc: 'Created complete logo identity, 12 Instagram post layouts, registration web UI kit in Figma, and lanyard passes for 1,500+ attendees.',
        feedbackLabel: '💬 Client Feedback (Fest Lead):',
        feedback: '"Divya delivered everything 2 days before deadline. Our fest registration exploded!"',
        author: 'Divya Sharma',
        ctaLabel: 'Hire for Design',
        ctaTo: '/services?cat=Design%20%26%20Creative'
    },
    {
        category: 'tech',
        gradient: 'linear-gradient(135deg, #24C6DC, #514A9D)',
        emoji: '🐧',
        badge: 'Tech Support',
        badgeBg: '#EBF2FF',
        badgeColor: '#3B5CCC',
        meta: '15+ Laptops',
        title: 'Ubuntu Dual-Boot & Dev Setup for CSE Batch',
        desc: 'Installed Linux Ubuntu with safe partition management, VS Code, GCC compilers, Git keys, and Python environments for 15+ engineering students.',
        feedbackLabel: '💬 Client Feedback (Rahul Sharma):',
        feedback: '"Karan fixed my grub boot loader in 20 minutes without any data loss!"',
        author: 'Karan Sharma',
        ctaLabel: 'Hire for Tech',
        ctaTo: '/services?cat=Hardware%20%2F%20Technical%20Help'
    },
    {
        category: 'hardware',
        gradient: 'linear-gradient(135deg, #11998E, #38EF7D)',
        emoji: '⚙️',
        badge: 'Hardware / 3D CAD',
        badgeBg: '#DCFCE7',
        badgeColor: '#166534',
        meta: '1st Prize Winner',
        title: 'SolidWorks 3D Drone Chassis for Campus Hackathon',
        desc: 'Modeled high-strength lightweight carbon fiber arms and payload delivery housing. Prototyped using university lab 3D printers.',
        feedbackLabel: '💬 Client Feedback (Robotics Team):',
        feedback: '"Priya\'s CAD dimensions were accurate to 0.1mm. Fitted motors flawlessly."',
        author: 'Priya Patel',
        ctaLabel: 'Hire for CAD',
        ctaTo: '/services?cat=Hardware%20%2F%20Technical%20Help'
    },
    {
        category: 'media',
        gradient: 'linear-gradient(135deg, #FC466B, #3F5EFB)',
        emoji: '🎬',
        badge: 'Video Editing',
        badgeBg: '#FEE2E2',
        badgeColor: '#991B1B',
        meta: '45K+ Views',
        title: 'Hostel Cultural Night Aftermovie & Reel Edits',
        desc: 'Cinematic color grading, sound synchronization, and fast-paced 4K vertical cuts produced for campus societies with high engagement.',
        feedbackLabel: '💬 Client Feedback (Cultural Sec):',
        feedback: '"Best event reel in our college history. Sound design was phenomenal."',
        author: 'Rohan Gupta',
        ctaLabel: 'Hire for Video',
        ctaTo: '/services?cat=Design%20%26%20Creative'
    },
    {
        category: 'design',
        gradient: 'linear-gradient(135deg, #F857A6, #FF5858)',
        emoji: '👕',
        badge: 'Merchandise Design',
        badgeBg: '#FFF1EB',
        badgeColor: '#F97316',
        meta: '300+ Hoodies',
        title: 'Batch 2026 Official Customized Hoodie Print',
        desc: 'Typography design, vector graphics, and screen print preparation for departmental varsity jackets with personalized sleeve embroidery.',
        feedbackLabel: '💬 Client Feedback (ECE Rep):',
        feedback: '"Quality was top-tier. Entire batch loved the minimalist back print!"',
        author: 'Aman Verma',
        ctaLabel: 'Hire for Merch',
        ctaTo: '/services?cat=Clothing%20%26%20Fashion'
    },
    {
        category: 'tech',
        gradient: 'linear-gradient(135deg, #4A00E0, #8E2DE2)',
        emoji: '💬',
        badge: 'Web Automation',
        badgeBg: '#EDE9FE',
        badgeColor: '#8B5CF6',
        meta: 'Campus Project',
        title: 'Direct WhatsApp Product Ordering Integration',
        desc: 'Engineered URL-encoded pre-filled WhatsApp message payload generator allowing frictionless hostel stationeries ordering in 1 click.',
        feedbackLabel: '💬 Client Feedback (Tuck Shop Manager):',
        feedback: '"Streamlined our practical notebook orders drastically during exam month."',
        author: 'CampusMart Team',
        ctaLabel: 'Try Tuck Shop',
        ctaTo: '/tuck-shop'
    }
];

const SHOWCASE_FILTERS = [
    { key: 'all', label: 'All Projects (6)' },
    { key: 'design', label: '🎨 Design & Branding' },
    { key: 'tech', label: '💻 Tech & Software' },
    { key: 'hardware', label: '🔧 Hardware & 3D' },
    { key: 'media', label: '📹 Video & Reels' }
];

function filterShowcaseItems(category) {
    if (category === 'all') return SHOWCASE_ITEMS;
    return SHOWCASE_ITEMS.filter((item) => item.category === category);
}

export default function ShowcasePage() {
    const [activeCat, setActiveCat] = useState('all');

    const visibleItems = useMemo(() => filterShowcaseItems(activeCat), [activeCat]);

    return (
        <>
            <Navbar />

            <div style={{ background: 'linear-gradient(135deg, #172554 0%, #3B5CCC 100%)', color: 'var(--neutral-white)', padding: '3.5rem 0', textAlign: 'center' }}>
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
                        Peer Freelancing &amp; Projects
                    </span>
                    <h1 style={{ fontSize: '2.6rem', color: 'var(--neutral-white)', marginBottom: '0.75rem' }}>
                        🌟 Client Showcase
                    </h1>
                    <p style={{ color: '#E2E8F0', maxWidth: '650px', margin: '0 auto', fontSize: '1.1rem', lineHeight: 1.6 }}>
                        Real campus projects, student deliverables, design branding, and engineering setups completed by students for peers and college clubs.
                    </p>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2.5rem' }} id="showcase-filter-tabs">
                        {SHOWCASE_FILTERS.map((f) => (
                            <button
                                key={f.key}
                                type="button"
                                aria-pressed={activeCat === f.key}
                                className={`btn btn-sm showcase-filter-btn ${activeCat === f.key ? 'btn-primary' : 'btn-outline'}`}
                                onClick={() => setActiveCat(f.key)}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-3" style={{ gap: '2rem', marginBottom: '3.5rem' }} id="showcase-grid">
                        {visibleItems.map((item) => (
                            <div key={item.title} className="card showcase-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                                <div aria-hidden="true" style={{ height: '200px', background: item.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem', color: 'white' }}>
                                    {item.emoji}
                                </div>
                                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                        <span className="badge-tag" style={{ position: 'static', background: item.badgeBg, color: item.badgeColor }}>
                                            {item.badge}
                                        </span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)' }}>{item.meta}</span>
                                    </div>
                                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', lineHeight: 1.6, marginBottom: '1rem', flex: 1 }}>
                                        {item.desc}
                                    </p>
                                    <div style={{ background: '#F8FAFC', border: '1px solid var(--neutral-border)', borderRadius: '8px', padding: '0.75rem', marginBottom: '1rem' }}>
                                        <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary-charcoal)' }}>{item.feedbackLabel}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)', fontStyle: 'italic' }}>{item.feedback}</div>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>By 👤 {item.author}</span>
                                        <Link to={item.ctaTo} className="btn btn-outline btn-sm">
                                            {item.ctaLabel}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="card" style={{ padding: '2.5rem', textAlign: 'center', background: 'linear-gradient(135deg, #172554, #1E2332)', color: 'white' }}>
                        <h2 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '0.75rem' }}>
                            Are you a skilled student creator, developer, or tutor?
                        </h2>
                        <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto 1.5rem auto', fontSize: '0.95rem' }}>
                            Monetize your talents right inside campus. Register as a service provider on CampusMart to showcase your portfolio and receive direct orders.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/services" className="btn btn-accent btn-lg">
                                🌟 Explore Campus Services
                            </Link>
                            <Link to="/contact" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>
                                Contact Student Leads
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

