export function dbGet(key) {
    try {
        const item = localStorage.getItem('cm_' + key);
        return item ? JSON.parse(item) : [];
    } catch (e) {
        console.error('LocalStorage dbGet Error:', e);
        return [];
    }
}

export function dbSet(key, value) {
    try {
        localStorage.setItem('cm_' + key, JSON.stringify(value));
    } catch (e) {
        console.error('LocalStorage dbSet Error:', e);
    }
}

export function getStoredSession() {
    try {
        const session = sessionStorage.getItem('cm_session');
        return session ? JSON.parse(session) : null;
    } catch {
        return null;
    }
}

export function saveStoredSession(user) {
    if (user) {
        sessionStorage.setItem('cm_session', JSON.stringify(user));
    } else {
        sessionStorage.removeItem('cm_session');
    }
}

export function formatCurrency(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
}

export function buildWhatsAppLink(phone, customMessage) {
    const cleanedPhone = String(phone || '9123456789').replace(/\D/g, '');
    const validPhone = cleanedPhone.length === 10 ? '91' + cleanedPhone : cleanedPhone;
    const encodedMsg = encodeURIComponent(customMessage);
    return `https://wa.me/${validPhone}?text=${encodedMsg}`;
}

export function calculateTrustScore(rating = 4.5, completedTx = 5) {
    const baseScore = rating * 18;
    const txBonus = Math.min(completedTx * 1.5, 10);
    return Math.min(Math.round(baseScore + txBonus), 100);
}

export function resolveImagePath(path) {
    if (!path) return '/assets/images/campus-fallback.jpg';
    if (
        path.startsWith('http://') ||
        path.startsWith('https://') ||
        path.startsWith('data:') ||
        path.startsWith('/')
    ) {
        return path;
    }
    const clean = path.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');
    return '/' + clean;
}

export function validatePasswordRequirements(password) {
    if (!password || typeof password !== 'string') {
        return { valid: false, message: 'Password is required.' };
    }
    if (password.length < 8) {
        return { valid: false, message: 'Password must be at least 8 characters long.' };
    }
    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one uppercase letter (A-Z).' };
    }
    if (!/[a-z]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one lowercase letter (a-z).' };
    }
    if (!/[0-9]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one number (0-9).' };
    }
    if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/.test(password)) {
        return { valid: false, message: 'Password must contain at least one special character (e.g. !@#$%^&*).' };
    }
    return { valid: true };
}

const API_ORIGIN =
    typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL
        ? String(import.meta.env.VITE_API_BASE_URL).replace(/\/+$/, '')
        : '';

export const API_BASE = API_ORIGIN
    ? `${API_ORIGIN}/api`
    : typeof window !== 'undefined' && window.location.port === '4173'
        ? 'http://localhost:5000/api'
        : '/api';

export const AUTH_API_BASE = `${API_BASE}/auth`;

