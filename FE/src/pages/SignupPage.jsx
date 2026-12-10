import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useApp } from '../context/AppContext';
import { AUTH_API_BASE, validatePasswordRequirements } from '../utils/helpers';

const OTP_LENGTH = 6;
const DEFAULT_OTP_COOLDOWN = 60;

function sanitizeOtpDigits(value) {
    return String(value || '').replace(/\D/g, '').slice(0, OTP_LENGTH);
}

export default function SignupPage() {
    const { setCurrentUser, showToast } = useApp();
    const navigate = useNavigate();

    const [role, setRole] = useState('buyer');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [college, setCollege] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const [otpStep, setOtpStep] = useState(false);
    const [challenge, setChallenge] = useState(null);
    const [otpInput, setOtpInput] = useState('');
    const [otpLoading, setOtpLoading] = useState(false);
    const [cooldown, setCooldown] = useState(0);
    const [formError, setFormError] = useState('');

    const otpInputRef = useRef(null);

    useEffect(() => {
        if (cooldown <= 0) return;
        const timer = setInterval(() => {
            setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
        }, 1000);
        return () => clearInterval(timer);
    }, [cooldown]);

    useEffect(() => {
        if (otpStep && otpInputRef.current) {
            otpInputRef.current.focus();
        }
    }, [otpStep]);

    const handleSignupSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        if (!fullName.trim() || !email.trim() || !password || !confirmPassword || !college.trim() || !phone.trim()) {
            const msg = 'Please fill in all required fields.';
            setFormError(msg);
            showToast(msg, 'warning');
            return;
        }
        if (password !== confirmPassword) {
            const msg = 'Passwords do not match.';
            setFormError(msg);
            showToast(msg, 'error');
            return;
        }
        const pwCheck = validatePasswordRequirements(password);
        if (!pwCheck.valid) {
            setFormError(pwCheck.message);
            showToast(pwCheck.message, 'warning');
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`${AUTH_API_BASE}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: fullName.trim(),
                    email: email.trim(),
                    password,
                    role,
                    college: college.trim(),
                    phone: phone.trim()
                })
            });
            const data = await response.json();

            if (response.ok && data.success && data.requireOtp) {
                setFormError('');
                setChallenge({
                    email: data.email || email.trim(),
                    challengeId: data.challengeId
                });
                setOtpInput('');
                setOtpStep(true);
                setCooldown(data.cooldownSeconds || DEFAULT_OTP_COOLDOWN);
                showToast(data.message || 'Verification code sent to your campus email.', 'success');
            } else {
                const msg = data.message || 'Registration failed. Please check your details.';
                setFormError(msg);
                showToast(msg, 'error');
            }
        } catch (err) {
            console.error('Registration API error:', err);
            const msg = 'Could not reach Campus Mart authentication server. Please check your connection.';
            setFormError(msg);
            showToast(msg, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleOtpSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        if (!challenge?.challengeId) {
            const msg = 'Verification challenge expired. Please submit the registration form again.';
            setFormError(msg);
            showToast(msg, 'error');
            return;
        }
        const otpVal = otpInput.trim();
        if (otpVal.length !== OTP_LENGTH) {
            const msg = 'Please enter the full 6-digit verification code.';
            setFormError(msg);
            showToast(msg, 'warning');
            return;
        }

        setOtpLoading(true);
        try {
            const response = await fetch(`${AUTH_API_BASE}/verify-registration-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: challenge.email,
                    challengeId: challenge.challengeId,
                    otp: otpVal
                })
            });
            const data = await response.json();

            if (response.ok && data.success) {
                setFormError('');
                showToast('🎉 ' + data.message, 'success');
                if (data.user) {
                    setCurrentUser(data.user);
                    setTimeout(() => {
                        navigate(data.user.role === 'seller' ? '/seller-dashboard' : '/buyer-dashboard');
                    }, 1000);
                } else {
                    setTimeout(() => navigate('/login'), 1200);
                }
            } else {
                const msg = data.message || 'Verification failed. Please check the code.';
                setFormError(msg);
                showToast(msg, 'error');
                otpInputRef.current?.select();
            }
        } catch (err) {
            console.error('OTP Verification error:', err);
            const msg = 'Failed to connect to verification server.';
            setFormError(msg);
            showToast(msg, 'error');
        } finally {
            setOtpLoading(false);
        }
    };

    const handleResend = async () => {
        if (!challenge || cooldown > 0) return;
        try {
            const response = await fetch(`${AUTH_API_BASE}/resend-registration-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: challenge.email, challengeId: challenge.challengeId })
            });
            const data = await response.json();
            if (response.ok && data.success) {
                setChallenge((prev) => ({ ...prev, challengeId: data.challengeId }));
                setOtpInput('');
                setCooldown(data.cooldownSeconds || DEFAULT_OTP_COOLDOWN);
                showToast(data.message || 'A fresh verification code has been dispatched.', 'success');
                otpInputRef.current?.focus();
            } else {
                showToast(data.message || 'Could not resend verification code.', 'error');
                if (data.code === 'COOLDOWN_ACTIVE' && data.waitSeconds) {
                    setCooldown(data.waitSeconds);
                }
            }
        } catch (err) {
            console.error('Resend OTP error:', err);
            showToast('Network error while requesting code resend.', 'error');
        }
    };

    return (
        <AuthLayout>
            {!otpStep ? (
                <div id="signup-form-section">
                    <h2>Create Account</h2>
                    <p className="subtitle">Join the ultimate student marketplace.</p>

                    {formError && (
                        <div className="otp-target-info font-mono" style={{ borderColor: 'var(--accent-red)', color: 'var(--accent-red)', background: '#FCE7E6' }} role="alert">
                            {formError}
                        </div>
                    )}

                    <form id="signup-form" onSubmit={handleSignupSubmit}>
                        <div className="input-group">
                            <label htmlFor="signup-role">Select Primary Role</label>
                            <div className="input-wrapper">
                                <select id="signup-role" value={role} onChange={(e) => setRole(e.target.value)}>
                                    <option value="buyer">Buyer (Discover products &amp; hire services)</option>
                                    <option value="seller">Seller (List items, run auctions, offer services)</option>
                                </select>
                            </div>
                        </div>

                        <div className="input-group">
                            <label htmlFor="signup-fullname">Full Name</label>
                            <div className="input-wrapper">
                                <input
                                    type="text"
                                    id="signup-fullname"
                                    placeholder="e.g. Rahul Sharma"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group grid-2">
                            <div>
                                <label htmlFor="signup-email">College Email</label>
                                <div className="input-wrapper">
                                    <input
                                        type="email"
                                        id="signup-email"
                                        placeholder="student@college.edu"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="signup-phone">WhatsApp No.</label>
                                <div className="input-wrapper">
                                    <input
                                        type="tel"
                                        id="signup-phone"
                                        placeholder="9876543210"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="input-group">
                            <label htmlFor="signup-college">College / Department / Branch</label>
                            <div className="input-wrapper">
                                <input
                                    type="text"
                                    id="signup-college"
                                    placeholder="Campus Institute of Tech (BTech CSE)"
                                    value={college}
                                    onChange={(e) => setCollege(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group grid-2">
                            <div>
                                <label htmlFor="signup-password">Password</label>
                                <div className="input-wrapper">
                                    <input
                                        type="password"
                                        id="signup-password"
                                        placeholder="••••••••"
                                        minLength={8}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="signup-confirmpassword">Confirm Password</label>
                                <div className="input-wrapper">
                                    <input
                                        type="password"
                                        id="signup-confirmpassword"
                                        placeholder="••••••••"
                                        minLength={8}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)', marginTop: '-0.4rem', marginBottom: '0.85rem', lineHeight: 1.4 }}>
                            🔒 Must be at least 8 characters with 1 uppercase, 1 lowercase, 1 number, and 1 special symbol.
                        </p>

                        <button type="submit" className="btn-continue" disabled={loading}>
                            {loading ? 'Verifying & Sending Code... ⏳' : 'Create Campus Account →'}
                        </button>
                    </form>

                    <div className="register-link">
                        Already have an account? <Link to="/login">Sign In Here</Link>
                    </div>
                </div>
            ) : (
                <div id="signup-otp-section">
                    <h2>Verify Your Email</h2>
                    <p className="subtitle">Enter the 6-digit code sent to your campus inbox.</p>

                    <div className="otp-target-info font-mono">
                        DISPATCHED TO: <span id="signup-otp-target-email">{challenge?.email}</span>
                    </div>

                    {formError && (
                        <div className="otp-target-info font-mono" style={{ borderColor: 'var(--accent-red)', color: 'var(--accent-red)', background: '#FCE7E6' }} role="alert">
                            {formError}
                        </div>
                    )}

                    <form id="signup-otp-form" onSubmit={handleOtpSubmit}>
                        <div className="input-group">
                            <label htmlFor="signup-otp-input">Enter 6-Digit Code</label>
                            <input
                                ref={otpInputRef}
                                type="text"
                                id="signup-otp-input"
                                className="otp-input-field"
                                placeholder="••••••"
                                maxLength={OTP_LENGTH}
                                pattern="[0-9]{6}"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                value={otpInput}
                                onChange={(e) => setOtpInput(sanitizeOtpDigits(e.target.value))}
                                onPaste={(e) => {
                                    e.preventDefault();
                                    setOtpInput(sanitizeOtpDigits(e.clipboardData.getData('text')));
                                }}
                                required
                            />
                        </div>

                        <button type="submit" className="btn-continue" id="signup-otp-submit-btn" disabled={otpLoading}>
                            {otpLoading ? 'Activating Account... ⏳' : 'Verify & Activate Account →'}
                        </button>

                        <div className="otp-actions-row">
                            <button
                                type="button"
                                id="signup-resend-btn"
                                className="resend-btn"
                                disabled={cooldown > 0}
                                onClick={handleResend}
                            >
                                {cooldown > 0 ? `Resend Code (${cooldown}s)` : 'Resend Code'}
                            </button>
                            <button
                                type="button"
                                id="signup-back-btn"
                                className="text-link-btn"
                                onClick={() => {
                                    setOtpStep(false);
                                    setCooldown(0);
                                }}
                            >
                                ← Change Details
                            </button>
                        </div>

                        <p className="otp-help-text">
                            Code expires in 5 minutes. Check your spam/junk folder if not received within 1 minute.
                        </p>
                    </form>
                </div>
            )}
        </AuthLayout>
    );
}

