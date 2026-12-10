import React, { useMemo, useState } from 'react';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import Navbar from '../components/Navbar';
import StarRating from '../components/StarRating';
import { useApp } from '../context/AppContext';
import { buildWhatsAppLink, formatCurrency, resolveImagePath } from '../utils/helpers';

const DEFAULT_MENTOR_IMAGE = 'assets/images/products/unsplash_bc7fd7de1a6a5302ac248f841c01a3d4.jpg';
const FALLBACK_IMAGE = '/assets/images/campus-fallback.jpg';
const DEFAULT_WHATSAPP_PHONE = '9876543210';

const REQUIREMENT_CATEGORIES = [
    { value: 'Software', label: 'Software & Programming' },
    { value: 'Hardware', label: 'Hardware & Electronics' },
    { value: 'Web Development', label: 'Web Development' },
    { value: 'Data Analysis', label: 'Data Analysis & ML' },
    { value: 'Documentation', label: 'Documentation & PPT' },
    { value: 'Other Academic Help', label: 'Other Academic Help' }
];

const RATING_OPTIONS = [
    { value: 5, label: '⭐⭐⭐⭐⭐ 5 Stars (Outstanding Guidance)' },
    { value: 4, label: '⭐⭐⭐⭐ 4 Stars (Very Helpful)' },
    { value: 3, label: '⭐⭐⭐ 3 Stars (Good Support)' },
    { value: 2, label: '⭐⭐ 2 Stars (Average)' },
    { value: 1, label: '⭐ 1 Star (Needs Improvement)' }
];

function isAcademicProvider(provider) {
    return (
        provider.isMentor ||
        provider.category === 'Academic Help' ||
        provider.category === 'Electronics & Tech' ||
        (provider.skills && (provider.skills.includes('Python') || provider.skills.includes('DBMS')))
    );
}

function parseSkillList(rawSkills, fallback = []) {
    return rawSkills.trim() ? rawSkills.split(',').map((s) => s.trim()) : fallback;
}

export default function AssignmentsPage() {
    const {
        academicRequests,
        serviceProviders,
        addAcademicRequest,
        addAcademicMentor,
        rateMentor,
        showToast
    } = useApp();

    const [reqModalOpen, setReqModalOpen] = useState(false);
    const [mentorModalOpen, setMentorModalOpen] = useState(false);
    const [rateTarget, setRateTarget] = useState(null);
    const [detailsMentorId, setDetailsMentorId] = useState(null);

    const [reqTitle, setReqTitle] = useState('');
    const [reqCategory, setReqCategory] = useState('Software');
    const [reqSkills, setReqSkills] = useState('');
    const [reqBudget, setReqBudget] = useState('');
    const [reqDeadline, setReqDeadline] = useState('');
    const [reqName, setReqName] = useState('');
    const [reqPhone, setReqPhone] = useState('');
    const [reqDesc, setReqDesc] = useState('');

    const [mentorName, setMentorName] = useState('');
    const [mentorPhone, setMentorPhone] = useState('');
    const [mentorRole, setMentorRole] = useState('');
    const [mentorPrice, setMentorPrice] = useState('');
    const [mentorSkills, setMentorSkills] = useState('');
    const [mentorDesc, setMentorDesc] = useState('');

    const [rateStars, setRateStars] = useState(5);
    const [rateFeedback, setRateFeedback] = useState('');

    const academicProviders = useMemo(
        () => serviceProviders.filter(isAcademicProvider),
        [serviceProviders]
    );

    const detailsMentor = useMemo(
        () => serviceProviders.find((p) => p.id === detailsMentorId) || null,
        [detailsMentorId, serviceProviders]
    );

    const handleRequirementSubmit = (e) => {
        e.preventDefault();
        if (!reqTitle.trim() || !Number(reqBudget) || !reqDeadline || !reqName.trim() || !reqPhone.trim() || !reqDesc.trim()) {
            showToast('Please fill in all required fields', 'warning');
            return;
        }
        const skills = parseSkillList(reqSkills, ['General Help']);
        addAcademicRequest({
            id: 'req_' + Date.now(),
            title: reqTitle.trim(),
            category: reqCategory,
            skills,
            budget: Number(reqBudget),
            deadline: reqDeadline,
            studentName: reqName.trim(),
            studentPhone: reqPhone.trim(),
            description: reqDesc.trim(),
            datePosted: new Date().toISOString().split('T')[0]
        });
        setReqModalOpen(false);
        setReqTitle('');
        setReqSkills('');
        setReqBudget('');
        setReqDeadline('');
        setReqName('');
        setReqPhone('');
        setReqDesc('');
    };

    const handleMentorSubmit = (e) => {
        e.preventDefault();
        if (!mentorName.trim() || !mentorPhone.trim() || !mentorRole.trim() || !Number(mentorPrice) || !mentorSkills.trim() || !mentorDesc.trim()) {
            showToast('Please fill in all fields to register as mentor', 'warning');
            return;
        }
        addAcademicMentor({
            id: 'mentor_' + Date.now(),
            name: mentorName.trim(),
            category: 'Academic Help',
            isMentor: true,
            skills: parseSkillList(mentorSkills),
            description: mentorDesc.trim(),
            startingPrice: Number(mentorPrice),
            experience: mentorRole.trim(),
            rating: 5.0,
            trustScore: 98,
            completedCount: 1,
            phone: mentorPhone.trim(),
            image: DEFAULT_MENTOR_IMAGE
        });
        setMentorModalOpen(false);
        setMentorName('');
        setMentorPhone('');
        setMentorRole('');
        setMentorPrice('');
        setMentorSkills('');
        setMentorDesc('');
    };

    const handleRateSubmit = (e) => {
        e.preventDefault();
        if (!rateTarget) return;
        rateMentor(rateTarget.id, Number(rateStars), rateFeedback.trim());
        setRateTarget(null);
        setRateStars(5);
        setRateFeedback('');
    };

    return (
        <>
            <Navbar />

            <div style={{ backgroundColor: '#6D28D9', color: 'var(--neutral-white)', padding: '2.5rem 0' }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2.2rem', color: 'var(--neutral-white)', marginBottom: '0.35rem' }}>
                            <span aria-hidden="true">📚</span> Academic Assistance &amp; Project Help
                        </h1>
                        <p style={{ color: '#EDE9FE' }}>
                            Connect with experienced campus peers for project guidance, debugging &amp; practical file assistance
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <button
                            type="button"
                            onClick={() => setMentorModalOpen(true)}
                            className="btn btn-primary btn-lg"
                            style={{ backgroundColor: 'var(--secondary-blue)' }}
                        >
                            <span aria-hidden="true">🌟</span> Join as a Mentor
                        </button>
                        <button type="button" onClick={() => setReqModalOpen(true)} className="btn btn-accent btn-lg">
                            <span aria-hidden="true">📝</span> Post Help Requirement
                        </button>
                    </div>
                </div>
            </div>

            <main className="section">
                <div className="container">
                    <div style={{ marginBottom: '3rem' }}>
                        <div className="section-title-wrap" style={{ textAlign: 'left', maxWidth: '100%', marginBottom: '1.5rem' }}>
                            <span className="section-subtitle">Student Postings</span>
                            <h2 className="section-title">Active Project Help Requests</h2>
                        </div>

                        <div className="grid grid-cols-2 responsive-layout" id="academic-requests-grid">
                            {academicRequests.length === 0 ? (
                                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }} className="card">
                                    <h3>No active student project help requests</h3>
                                    <p style={{ color: 'var(--neutral-text-muted)' }}>
                                        Post your requirement to connect with student mentors.
                                    </p>
                                </div>
                            ) : (
                                academicRequests.map((r) => {
                                    const waMsg = `Hi ${r.studentName}, I saw your Academic Help post "${r.title}" on CampusMart. I'd like to offer project guidance for your budget of ${formatCurrency(r.budget)}.`;
                                    const waUrl = buildWhatsAppLink(r.studentPhone || DEFAULT_WHATSAPP_PHONE, waMsg);

                                    return (
                                        <div key={r.id} className="card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                                <div>
                                                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
                                                        {r.category}
                                                    </span>
                                                    <h3 style={{ fontSize: '1.15rem', marginTop: '0.2rem' }}>{r.title}</h3>
                                                </div>
                                                <div style={{ textAlign: 'right' }}>
                                                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-charcoal)' }}>
                                                        {formatCurrency(r.budget)}
                                                    </span>
                                                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--neutral-text-muted)' }}>
                                                        Deadline: {r.deadline}
                                                    </span>
                                                </div>
                                            </div>

                                            <p style={{ fontSize: '0.9rem', color: 'var(--neutral-text-muted)', marginBottom: '1rem' }}>
                                                {r.description}
                                            </p>

                                            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                                                {(r.skills || []).map((s, idx) => (
                                                    <span
                                                        key={idx}
                                                        style={{
                                                            background: '#EEF2FF',
                                                            color: '#4F46E5',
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

                                            <div
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    paddingTop: '0.75rem',
                                                    borderTop: '1px solid var(--neutral-border)'
                                                }}
                                            >
                                                <span style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>
                                                    Posted by: <strong><span aria-hidden="true">👤</span> {r.studentName}</strong>
                                                </span>
                                                <a
                                                    href={waUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`Offer help to ${r.studentName} on WhatsApp for ${r.title}`}
                                                    className="btn btn-accent btn-sm"
                                                    style={{ backgroundColor: '#25D366', color: 'white' }}
                                                >
                                                    <span aria-hidden="true">💬</span> Offer Help via WhatsApp
                                                </a>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    <div>
                        <div className="section-title-wrap" style={{ textAlign: 'left', maxWidth: '100%', marginBottom: '1.5rem' }}>
                            <span className="section-subtitle">Verified Mentors</span>
                            <h2 className="section-title">Campus Academic Helpers &amp; Mentors</h2>
                        </div>

                        <div className="grid grid-cols-3" id="academic-helpers-grid">
                            {academicProviders.length === 0 ? (
                                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }} className="card">
                                    <h3>No registered academic mentors yet</h3>
                                    <p style={{ color: 'var(--neutral-text-muted)' }}>
                                        Click &quot;Join as a Mentor&quot; to offer guidance to junior peers.
                                    </p>
                                </div>
                            ) : (
                                academicProviders.map((p) => {
                                    const waMsg = `Hi ${p.name}, I found your mentor profile on CampusMart under Academic Assistance. I need project guidance. Are you available for a session?`;
                                    const waUrl = buildWhatsAppLink(p.phone || DEFAULT_WHATSAPP_PHONE, waMsg);
                                    const ratingCount = (p.reviews || []).length || p.completedCount || 12;

                                    return (
                                        <div key={p.id} className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                            <div
                                                role="button"
                                                tabIndex={0}
                                                aria-label={`View profile and reviews for ${p.name}`}
                                                onClick={() => setDetailsMentorId(p.id)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === ' ') {
                                                        e.preventDefault();
                                                        setDetailsMentorId(p.id);
                                                    }
                                                }}
                                                style={{ cursor: 'pointer' }}
                                                title="Click to view full profile & reviews"
                                            >
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                                    <img
                                                        src={resolveImagePath(p.image || DEFAULT_MENTOR_IMAGE)}
                                                        alt={p.name}
                                                        style={{ width: '54px', height: '54px', borderRadius: 'var(--radius-full)', objectFit: 'cover' }}
                                                        onError={(e) => {
                                                            e.currentTarget.src = FALLBACK_IMAGE;
                                                        }}
                                                    />
                                                    <div>
                                                        <h4 style={{ fontSize: '1.05rem', marginBottom: '2px' }}>{p.name}</h4>
                                                        <span style={{ fontSize: '0.8rem', color: 'var(--secondary-blue)', fontWeight: 600 }}>
                                                            <span aria-hidden="true">🎓</span> {p.experience || 'Campus Academic Mentor'}
                                                        </span>
                                                    </div>
                                                </div>

                                                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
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
                                            </div>

                                            <div>
                                                <div
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'space-between',
                                                        marginBottom: '0.75rem',
                                                        paddingTop: '0.75rem',
                                                        borderTop: '1px solid var(--neutral-border)'
                                                    }}
                                                >
                                                    <span style={{ fontSize: '0.9rem' }}>
                                                        Fee: <strong style={{ color: 'var(--primary-charcoal)', fontSize: '1.05rem' }}>{formatCurrency(p.startingPrice)}</strong>
                                                    </span>
                                                    <div style={{ textAlign: 'right' }}>
                                                        <StarRating rating={p.rating || 4.9} />
                                                        <span style={{ fontSize: '0.75rem', color: 'var(--neutral-text-muted)' }}>
                                                            ({ratingCount} reviews)
                                                        </span>
                                                    </div>
                                                </div>

                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <a
                                                        href={waUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label={`Chat with ${p.name} on WhatsApp`}
                                                        className="btn btn-outline btn-sm"
                                                        style={{ flex: 2, color: '#25D366', borderColor: '#25D366' }}
                                                    >
                                                        <span aria-hidden="true">💬</span> WhatsApp
                                                    </a>
                                                    <button
                                                        type="button"
                                                        aria-label={`Rate ${p.name}`}
                                                        onClick={() => setRateTarget(p)}
                                                        className="btn btn-primary btn-sm"
                                                        style={{ flex: 1.5, fontSize: '0.8rem' }}
                                                    >
                                                        <span aria-hidden="true">⭐</span> Rate
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Modal isOpen={reqModalOpen} onClose={() => setReqModalOpen(false)} title="📝 Post Academic / Project Requirement" maxWidth="600px">
                <form id="post-requirement-form" onSubmit={handleRequirementSubmit}>
                    <div className="form-group">
                        <label htmlFor="req-title" className="form-label">Requirement Title</label>
                        <input
                            id="req-title"
                            type="text"
                            className="form-control"
                            placeholder="e.g. Need Guidance for 3rd Year DBMS Mini Project"
                            value={reqTitle}
                            onChange={(e) => setReqTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                        <div className="form-group">
                            <label htmlFor="req-category" className="form-label">Category</label>
                            <select id="req-category" className="form-select" value={reqCategory} onChange={(e) => setReqCategory(e.target.value)} required>
                                {REQUIREMENT_CATEGORIES.map((cat) => (
                                    <option key={cat.value} value={cat.value}>
                                        {cat.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="req-skills" className="form-label">Required Skills (Comma separated)</label>
                            <input
                                id="req-skills"
                                type="text"
                                className="form-control"
                                placeholder="e.g. SQL, C++, MATLAB"
                                value={reqSkills}
                                onChange={(e) => setReqSkills(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                        <div className="form-group">
                            <label htmlFor="req-budget" className="form-label">Budget (₹)</label>
                            <input
                                id="req-budget"
                                type="number"
                                className="form-control"
                                placeholder="800"
                                value={reqBudget}
                                onChange={(e) => setReqBudget(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="req-deadline" className="form-label">Submission Deadline</label>
                            <input
                                id="req-deadline"
                                type="date"
                                className="form-control"
                                value={reqDeadline}
                                onChange={(e) => setReqDeadline(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                        <div className="form-group">
                            <label htmlFor="req-name" className="form-label">Your Name</label>
                            <input
                                id="req-name"
                                type="text"
                                className="form-control"
                                placeholder="Rahul Sharma"
                                value={reqName}
                                onChange={(e) => setReqName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="req-phone" className="form-label">WhatsApp Phone Number</label>
                            <input
                                id="req-phone"
                                type="tel"
                                className="form-control"
                                placeholder="9876543210"
                                value={reqPhone}
                                onChange={(e) => setReqPhone(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="req-desc" className="form-label">Requirement Details &amp; Guidance Needed</label>
                        <textarea
                            id="req-desc"
                            className="form-control"
                            rows={3}
                            placeholder="Describe the assistance or explanation you need..."
                            value={reqDesc}
                            onChange={(e) => setReqDesc(e.target.value)}
                            required
                        ></textarea>
                    </div>

                    <div className="modal-footer" style={{ padding: '1rem 0 0' }}>
                        <button type="button" onClick={() => setReqModalOpen(false)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-accent">
                            Publish Requirement
                        </button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={mentorModalOpen} onClose={() => setMentorModalOpen(false)} title="🌟 Register as Campus Academic Mentor" maxWidth="600px">
                <form id="add-mentor-form" onSubmit={handleMentorSubmit}>
                    <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                        <div className="form-group">
                            <label htmlFor="mentor-name" className="form-label">Full Name</label>
                            <input
                                id="mentor-name"
                                type="text"
                                className="form-control"
                                placeholder="e.g. Aman Verma"
                                value={mentorName}
                                onChange={(e) => setMentorName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="mentor-phone" className="form-label">WhatsApp Phone Number</label>
                            <input
                                id="mentor-phone"
                                type="tel"
                                className="form-control"
                                placeholder="9876543210"
                                value={mentorPhone}
                                onChange={(e) => setMentorPhone(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
                        <div className="form-group">
                            <label htmlFor="mentor-role" className="form-label">Branch / Year / Role</label>
                            <input
                                id="mentor-role"
                                type="text"
                                className="form-control"
                                placeholder="e.g. 4th Year CSE / TA"
                                value={mentorRole}
                                onChange={(e) => setMentorRole(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="mentor-price" className="form-label">Hourly / Session Fee (₹)</label>
                            <input
                                id="mentor-price"
                                type="number"
                                className="form-control"
                                placeholder="250"
                                value={mentorPrice}
                                onChange={(e) => setMentorPrice(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="mentor-skills" className="form-label">Specialization Skills (Comma separated)</label>
                        <input
                            id="mentor-skills"
                            type="text"
                            className="form-control"
                            placeholder="e.g. Python, DBMS, React, Circuit Design"
                            value={mentorSkills}
                            onChange={(e) => setMentorSkills(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="mentor-desc" className="form-label">Bio &amp; Teaching Experience</label>
                        <textarea
                            id="mentor-desc"
                            className="form-control"
                            rows={3}
                            placeholder="Describe your expertise, CGPA, subjects taught, or how you help junior peers..."
                            value={mentorDesc}
                            onChange={(e) => setMentorDesc(e.target.value)}
                            required
                        ></textarea>
                    </div>

                    <div className="modal-footer" style={{ padding: '1rem 0 0' }}>
                        <button type="button" onClick={() => setMentorModalOpen(false)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-accent">
                            Publish Mentor Profile
                        </button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={Boolean(rateTarget)} onClose={() => setRateTarget(null)} title="⭐ Rate Academic Mentor" maxWidth="480px">
                <form id="rate-mentor-form" onSubmit={handleRateSubmit}>
                    <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                        <h4 style={{ fontSize: '1.2rem', color: 'var(--secondary-blue)' }}>{rateTarget?.name}</h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--neutral-text-muted)' }}>
                            How helpful was this mentor for your academic project?
                        </p>
                    </div>

                    <div className="form-group">
                        <label htmlFor="rate-stars" className="form-label">Select Star Rating</label>
                        <select id="rate-stars" className="form-select" value={rateStars} onChange={(e) => setRateStars(Number(e.target.value))} required>
                            {RATING_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="rate-feedback" className="form-label">Short Review / Feedback (Optional)</label>
                        <textarea
                            id="rate-feedback"
                            className="form-control"
                            rows={2}
                            placeholder="e.g. Cleared all my SQL join concepts in 30 mins!"
                            value={rateFeedback}
                            onChange={(e) => setRateFeedback(e.target.value)}
                        ></textarea>
                    </div>

                    <div className="modal-footer" style={{ padding: '1rem 0 0' }}>
                        <button type="button" onClick={() => setRateTarget(null)} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Submit Rating
                        </button>
                    </div>
                </form>
            </Modal>

            <Modal
                isOpen={Boolean(detailsMentor)}
                onClose={() => setDetailsMentorId(null)}
                title="🎓 Mentor Profile & Reviews"
                maxWidth="900px"
                footer={
                    <button type="button" onClick={() => setDetailsMentorId(null)} className="btn btn-outline btn-block">
                        Close Profile
                    </button>
                }
            >
                {detailsMentor && (
                    <div className="mentor-details-grid">
                        <div>
                            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', textAlign: 'left' }}>
                                <img
                                    src={resolveImagePath(detailsMentor.image || DEFAULT_MENTOR_IMAGE)}
                                    alt={detailsMentor.name}
                                    style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-full)', objectFit: 'cover', border: '2px solid var(--secondary-blue-light)' }}
                                    onError={(e) => {
                                        e.currentTarget.src = FALLBACK_IMAGE;
                                    }}
                                />
                                <div style={{ flex: 1, minWidth: '200px' }}>
                                    <h3 style={{ fontSize: '1.4rem', marginBottom: '4px', color: 'var(--primary-charcoal)' }}>{detailsMentor.name}</h3>
                                    <div style={{ fontSize: '0.88rem', color: 'var(--secondary-blue)', fontWeight: 600, marginBottom: '6px' }}>
                                        🎓 {detailsMentor.experience || 'Campus Academic Mentor'}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                        <StarRating rating={detailsMentor.rating || 4.9} />
                                        <span style={{ fontSize: '0.82rem', color: 'var(--neutral-text-muted)' }}>
                                            ({(detailsMentor.reviews || []).length} reviews)
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                                <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', borderBottom: '2px solid var(--secondary-blue-light)', paddingBottom: '4px', display: 'inline-block' }}>
                                    About Mentor
                                </h4>
                                <p style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.5, margin: 0 }}>{detailsMentor.description}</p>
                            </div>

                            <div style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                                <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', borderBottom: '2px solid var(--secondary-blue-light)', paddingBottom: '4px', display: 'inline-block' }}>
                                    Skills &amp; Specializations
                                </h4>
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '4px' }}>
                                    {(detailsMentor.skills || []).map((s, idx) => (
                                        <span
                                            key={idx}
                                            style={{
                                                background: 'var(--secondary-blue-light)',
                                                color: 'var(--secondary-blue)',
                                                fontSize: '0.78rem',
                                                fontWeight: 600,
                                                padding: '4px 10px',
                                                borderRadius: 'var(--radius-sm)'
                                            }}
                                        >
                                            {s}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div
                                className="card"
                                style={{
                                    background: 'var(--neutral-bg)',
                                    padding: '1.25rem',
                                    marginBottom: '0.5rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '1rem',
                                    borderLeft: '4px solid var(--secondary-blue)',
                                    textAlign: 'left'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                                    <div>
                                        <span style={{ fontSize: '0.82rem', color: 'var(--neutral-text-muted)', display: 'block' }}>
                                            Session / Guidance Fee
                                        </span>
                                        <strong style={{ fontSize: '1.3rem', color: 'var(--primary-charcoal)' }}>
                                            {formatCurrency(detailsMentor.startingPrice)}
                                        </strong>
                                    </div>
                                    <span className="trust-badge" style={{ background: '#ECFDF5', color: '#047857', fontSize: '0.75rem', padding: '4px 8px', borderRadius: '4px', fontWeight: 600 }}>
                                        🛡️ Trust Score: {detailsMentor.trustScore || 95}%
                                    </span>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
                                    <a
                                        href={buildWhatsAppLink(
                                            detailsMentor.phone || DEFAULT_WHATSAPP_PHONE,
                                            `Hi ${detailsMentor.name}, I found your mentor profile on CampusMart. I would like to book an academic assistance session with you.`
                                        )}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-outline"
                                        style={{ flex: 1, color: '#25D366', borderColor: '#25D366', background: '#fff', padding: '0.6rem', fontSize: '0.9rem', textAlign: 'center' }}
                                    >
                                        💬 WhatsApp Mentor
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const target = detailsMentor;
                                            setDetailsMentorId(null);
                                            setRateTarget(target);
                                        }}
                                        className="btn btn-primary"
                                        style={{ flex: 1, padding: '0.6rem', fontSize: '0.9rem' }}
                                    >
                                        ⭐ Rate Mentor
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="mentor-details-reviews-col">
                            <h4
                                style={{
                                    fontSize: '1rem',
                                    marginBottom: '0.75rem',
                                    borderBottom: '2px solid var(--secondary-blue-light)',
                                    paddingBottom: '4px',
                                    display: 'inline-block',
                                    alignSelf: 'flex-start',
                                    textAlign: 'left'
                                }}
                            >
                                Student Reviews &amp; Feedback
                            </h4>
                            <div style={{ flex: 1, maxHeight: '420px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                                {(detailsMentor.reviews || []).length === 0 ? (
                                    <div
                                        style={{
                                            textAlign: 'center',
                                            padding: '1.5rem',
                                            background: 'var(--neutral-bg)',
                                            borderRadius: 'var(--radius-md)',
                                            color: 'var(--neutral-text-muted)',
                                            fontSize: '0.88rem'
                                        }}
                                    >
                                        💬 No reviews written yet. Be the first to rate this mentor!
                                    </div>
                                ) : (
                                    (detailsMentor.reviews || []).map((rev, idx) => (
                                        <div
                                            key={idx}
                                            style={{
                                                padding: '1rem',
                                                border: '1px solid var(--neutral-border)',
                                                borderRadius: 'var(--radius-md)',
                                                marginBottom: '0.75rem',
                                                background: 'var(--neutral-white)',
                                                textAlign: 'left'
                                            }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                                                <strong style={{ fontSize: '0.92rem', color: 'var(--primary-charcoal)' }}>👤 {rev.reviewerName}</strong>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--neutral-text-muted)' }}>{rev.date}</span>
                                            </div>
                                            <div style={{ marginBottom: '0.4rem' }}>
                                                <StarRating rating={rev.rating} />
                                            </div>
                                            <p style={{ fontSize: '0.88rem', color: 'var(--text)', lineHeight: 1.45, margin: 0 }}>{rev.comment}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>

            <Footer />
        </>
    );
}

