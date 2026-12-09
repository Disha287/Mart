import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { useApp } from '../context/AppContext';
import { AUTH_API_BASE } from '../utils/helpers';

export default function LoginPage() {
    const { setCurrentUser, showToast } = useApp();
    const navigate = useNavigate();

    const [role, setRole] = useState('buyer');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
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

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setFormError('');
        const identifier = email.trim();
        if (!identifier) {
            setFormError('Please enter your campus email.');
            showToast('Please enter your campus email.', 'warning');
            return;
        }
        if (!password) {
            setFormError('Please enter your password.');
            showToast('Please enter your password.', 'warning');
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(`${AUTH_API_BASE}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: identifier, password, role })
            });
            const data = await response.json();

            if (response.ok && data.success && data.requireOtp) {
                setFormError('');
                setChallenge({
                    email: data.email || identifier,
                    challengeId: data.challengeId,
                    role
                });
                setOtpInput('');
                setOtpStep(true);
                setCooldown(data.cooldownSeconds || 60);
                showToast(data.message || 'Login verification code sent to your email.', 'success');
            } else if (response.status === 403 && data.unverified) {
                setFormError(data.message);
                showToast('⚠️ ' + data.message, 'warning');
            } else {
                const msg = data.message || 'Invalid email or password.';
                setFormError(msg);
                showToast(msg, 'error');
            }
        } catch (err) {
            console.error('Login error:', err);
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
            const msg = 'Verification challenge expired. Please enter your credentials again.';
            setFormError(msg);
            showToast(msg, 'error');
            return;
        }
        const otpVal = otpInput.trim();
        if (otpVal.length !== 6) {
            const msg = 'Please enter the 6-digit verification code.';
            setFormError(msg);
            showToast(msg, 'warning');
            return;
        }

        setOtpLoading(true);
        try {
            const response = await fetch(`${AUTH_API_BASE}/verify-login-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: challenge.email,
                    challengeId: challenge.challengeId,
                    otp: otpVal,
                    role: challenge.role
                })
            });
            const data = await response.json();

            if (response.ok && data.success && data.user) {
                setFormError('');
                setCurrentUser(data.user);
                showToast('🎉 Login successful! Welcome back.', 'success');
                setTimeout(() => {
                    navigate(data.user.role === 'seller' ? '/seller-dashboard' : '/buyer-dashboard');
                }, 800);
            } else {
                const msg = data.message || 'Invalid verification code.';
                setFormError(msg);
                showToast(msg, 'error');
                otpInputRef.current?.select();
            }
        } catch (err) {
            console.error('Login OTP verification error:', err);
            const msg = 'Failed to verify login code.';
            setFormError(msg);
            showToast(msg, 'error');
        } finally {
            setOtpLoading(false);
        }
    };

    const handleResend = async () => {
        if (!challenge || cooldown > 0) return;
        try {
            const response = await fetch(`${AUTH_API_BASE}/resend-login-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: challenge.email, challengeId: challenge.challengeId })
            });
            const data = await response.json();
            if (response.ok && data.success) {
                setChallenge((prev) => ({ ...prev, challengeId: data.challengeId }));
                setOtpInput('');
                setCooldown(data.cooldownSeconds || 60);
                showToast(data.message || 'A fresh login code has been dispatched.', 'success');
                otpInputRef.current?.focus();
            } else {
                showToast(data.message || 'Could not resend code.', 'error');
                if (data.code === 'COOLDOWN_ACTIVE' && data.waitSeconds) {
                    setCooldown(data.waitSeconds);
                }
            }
        } catch (err) {
            console.error('Resend Login OTP error:', err);
            showToast('Network error while requesting code resend.', 'error');
        }
    };

    return (
        <AuthLayout>
            {!otpStep ? (
                <div id="login-form-section">
                    <h2>Sign in to CampusMart</h2>
                    <p className="subtitle">Welcome back! Let&apos;s get you started.</p>

                    {formError && (
                        <div className="otp-target-info font-mono" style={{ borderColor: 'var(--accent-red)', color: 'var(--accent-red)', background: '#FCE7E6' }} role="alert">
                            {formError}
                        </div>
                    )}

                    <form id="login-form" onSubmit={handleLoginSubmit}>
                        <div className="input-group">
                            <label htmlFor="login-role">Select Role</label>
                            <div className="input-wrapper">
                                <select id="login-role" value={role} onChange={(e) => setRole(e.target.value)}>
                                    <option value="buyer">Buyer (Browse, Wishlist, Order)</option>
                                    <option value="seller">Seller (List products, Manage Bids/Offers)</option>
                                </select>
                            </div>
                        </div>

                        <div className="input-group">
                            <label htmlFor="login-email">Campus Email</label>
                            <div className="input-wrapper">
                                <input
                                    type="email"
                                    id="login-email"
                                    placeholder="student@college.edu"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label htmlFor="login-password">Password</label>
                            <div className="input-wrapper">
                                <input
                                    type="password"
                                    id="login-password"
                                    placeholder="••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="privacy-box">
                            <div className="icon">🛡️</div>
                            <div className="text">
                                <h5>Two-Factor Authentication Protected</h5>
                                <p>A secure 6-digit verification code will be sent to your campus email.</p>
                            </div>
                        </div>

                        <button type="submit" className="btn-continue" disabled={loading}>
                            {loading ? 'Verifying Credentials... ⏳' : 'Continue to Verification →'}
                        </button>
                    </form>

                    <div className="register-link">
                        Don&apos;t have an account? <Link to="/signup">Register here</Link>
                    </div>
                </div>
            ) : (
                <div id="login-otp-section">
                    <h2>Two-Factor Sign In</h2>
                    <p className="subtitle">Security Check: Enter the 6-digit verification code.</p>

                    <div className="otp-target-info font-mono">
                        DISPATCHED TO: <span id="login-otp-target-email">{challenge?.email}</span>
                    </div>

                    {formError && (
                        <div className="otp-target-info font-mono" style={{ borderColor: 'var(--accent-red)', color: 'var(--accent-red)', background: '#FCE7E6' }} role="alert">
                            {formError}
                        </div>
                    )}

                    <form id="login-otp-form" onSubmit={handleOtpSubmit}>
                        <div className="input-group">
                            <label htmlFor="login-otp-input">Enter 6-Digit Code</label>
                            <input
                                ref={otpInputRef}
                                type="text"
                                id="login-otp-input"
                                className="otp-input-field"
                                placeholder="••••••"
                                maxLength={6}
                                pattern="[0-9]{6}"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                value={otpInput}
                                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                onPaste={(e) => {
                                    e.preventDefault();
                                    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
                                    setOtpInput(pasted);
                                }}
                                required
                            />
                        </div>

                        <button type="submit" className="btn-continue" id="login-otp-submit-btn" disabled={otpLoading}>
                            {otpLoading ? 'Verifying Code... ⏳' : 'Verify & Enter Campus Mart →'}
                        </button>

                        <div className="otp-actions-row">
                            <button
                                type="button"
                                id="login-resend-btn"
                                className="resend-btn"
                                disabled={cooldown > 0}
                                onClick={handleResend}
                            >
                                {cooldown > 0 ? `Resend Code (${cooldown}s)` : 'Resend Code'}
                            </button>
                            <button
                                type="button"
                                id="login-back-btn"
                                className="text-link-btn"
                                onClick={() => {
                                    setOtpStep(false);
                                    setCooldown(0);
                                }}
                            >
                                ← Change Account
                            </button>
                        </div>

                        <p className="otp-help-text">
                            Code expires in 5 minutes. Protect your account by keeping this code private.
                        </p>
                    </form>
                </div>
            )}
        </AuthLayout>
    );
}

