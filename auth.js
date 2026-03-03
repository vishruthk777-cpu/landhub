// Auth utilities - shared across auth pages
// This file provides comprehensive authentication functionality

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if email is valid
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if phone is valid (10+ digits)
 */
function validatePhone(phone) {
    const phoneRegex = /^[0-9+\-\s\(\)]+$/;
    const digits = phone.replace(/\D/g, '');
    return phoneRegex.test(phone) && digits.length >= 10;
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - Object with strength info
 */
function validatePassword(password) {
    let strength = 0;
    const feedback = [];

    if (password.length >= 8) strength++;
    else feedback.push('At least 8 characters');

    if (password.length >= 12) strength++;
    else feedback.push('At least 12 characters for strong');

    if (/[a-z]/.test(password)) strength++;
    else feedback.push('Include lowercase letters');

    if (/[A-Z]/.test(password)) strength++;
    else feedback.push('Include uppercase letters');

    if (/[0-9]/.test(password)) strength++;
    else feedback.push('Include numbers');

    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;
    else feedback.push('Include special characters');

    return {
        isValid: password.length >= 6,
        strength: strength,
        maxStrength: 6,
        feedback: feedback,
        level: strength <= 2 ? 'weak' : strength <= 4 ? 'medium' : 'strong'
    };
}

/**
 * Store user session in localStorage
 * @param {string} email - User email
 * @param {object} userData - Additional user data
 */
function storeUserSession(email, userData = {}) {
    const session = {
        email: email,
        loginTime: new Date().toISOString(),
        isLoggedIn: true,
        ...userData
    };
    localStorage.setItem('userSession', JSON.stringify(session));
    // Store simple flag for quick checks
    localStorage.setItem('isUserLoggedIn', 'true');
}

/**
 * Get user session from localStorage
 * @returns {object|null} - User session object or null if not logged in
 */
function getUserSession() {
    const session = localStorage.getItem('userSession');
    return session ? JSON.parse(session) : null;
}

/**
 * Check if user is logged in
 * @returns {boolean} - True if user is logged in
 */
function isUserLoggedIn() {
    return localStorage.getItem('isUserLoggedIn') === 'true';
}

/**
 * Logout user
 */
function logout() {
    localStorage.removeItem('userSession');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('isUserLoggedIn');
    localStorage.removeItem('rememberMe');
    window.location.href = 'index.html';
}

/**
 * Update user profile
 * @param {object} updates - Updated user data
 */
function updateUserProfile(updates) {
    const session = getUserSession();
    if (session) {
        const updatedSession = { ...session, ...updates };
        storeUserSession(session.email, updatedSession);
    }
}

/**
 * Check session validity and expiration
 * @param {number} maxAgeHours - Maximum session age in hours (default 24)
 * @returns {boolean} - True if session is still valid
 */
function isSessionValid(maxAgeHours = 24) {
    const session = getUserSession();
    if (!session || !session.loginTime) return false;

    const loginTime = new Date(session.loginTime);
    const now = new Date();
    const ageHours = (now - loginTime) / (1000 * 60 * 60);

    return ageHours < maxAgeHours;
}

/**
 * Format phone number for display
 * @param {string} phone - Unformatted phone number
 * @returns {string} - Formatted phone number
 */
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
        return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    return phone;
}

/**
 * Show toast notification (can be enhanced with actual UI)
 * @param {string} message - Message to display
 * @param {string} type - Type of notification (success, error, info)
 */
function showToast(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // In production, implement a proper toast notification system
}

/**
 * Simulate API call with delay
 * @param {function} callback - Callback function
 * @param {number} delay - Delay in milliseconds (default 1000)
 */
function simulateAPICall(callback, delay = 1000) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(callback());
        }, delay);
    });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateEmail,
        validatePhone,
        validatePassword,
        storeUserSession,
        getUserSession,
        isUserLoggedIn,
        logout,
        updateUserProfile,
        isSessionValid,
        formatPhoneNumber,
        showToast,
        simulateAPICall
    };
}
