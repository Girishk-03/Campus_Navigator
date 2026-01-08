import { User } from '../types';

// Admin credentials - In production, these should be in environment variables
// and passwords should be hashed on the server side
const getAdminCredentials = () => {
    // Get credentials from environment or use defaults
    const email = typeof process !== 'undefined' && process.env.ADMIN_EMAIL 
        ? process.env.ADMIN_EMAIL 
        : 'admin@acharya.edu';
    
    const password = typeof process !== 'undefined' && process.env.ADMIN_PASSWORD 
        ? process.env.ADMIN_PASSWORD 
        : 'Admin@2024#Secure';
    
    console.log('Admin credentials loaded:', { email, passwordLength: password.length });
    
    return { email, password };
};

// Simple session storage
interface AuthSession {
    user: User;
    token: string;
    expiresAt: number;
}

let currentSession: AuthSession | null = null;
const failedAttempts: Map<string, { count: number; lastAttempt: number }> = new Map();
const MAX_FAILED_ATTEMPTS = 3;
const LOCKOUT_DURATION = 15 * 60 * 1000; // 15 minutes
const SESSION_DURATION = 60 * 60 * 1000; // 1 hour

// Generate a simple session token
function generateToken(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Simple password validation (in production, use bcrypt on server side)
function validatePassword(inputPassword: string, actualPassword: string): boolean {
    // Trim whitespace to avoid issues with copy-paste
    const cleanInput = inputPassword.trim();
    const cleanActual = actualPassword.trim();
    console.log('Password validation:', { 
        inputLength: cleanInput.length, 
        expectedLength: cleanActual.length,
        match: cleanInput === cleanActual 
    });
    return cleanInput === cleanActual;
}

// Check if email is locked out due to failed attempts
function isLockedOut(email: string): boolean {
    const attempts = failedAttempts.get(email);
    if (!attempts) return false;
    
    if (attempts.count >= MAX_FAILED_ATTEMPTS) {
        const timeSinceLastAttempt = Date.now() - attempts.lastAttempt;
        if (timeSinceLastAttempt < LOCKOUT_DURATION) {
            return true;
        } else {
            // Reset after lockout period
            failedAttempts.delete(email);
            return false;
        }
    }
    return false;
}

// Record failed login attempt
function recordFailedAttempt(email: string): void {
    const attempts = failedAttempts.get(email) || { count: 0, lastAttempt: 0 };
    attempts.count++;
    attempts.lastAttempt = Date.now();
    failedAttempts.set(email, attempts);
}

// Clear failed attempts on successful login
function clearFailedAttempts(email: string): void {
    failedAttempts.delete(email);
}

// Get remaining lockout time in minutes
function getRemainingLockoutTime(email: string): number {
    const attempts = failedAttempts.get(email);
    if (!attempts || attempts.count < MAX_FAILED_ATTEMPTS) return 0;
    
    const timeSinceLastAttempt = Date.now() - attempts.lastAttempt;
    const remainingTime = LOCKOUT_DURATION - timeSinceLastAttempt;
    return Math.ceil(remainingTime / 60000); // Convert to minutes
}

/**
 * Authenticate admin user with email and password
 */
export async function loginAdmin(email: string, password: string): Promise<{
    success: boolean;
    user?: User;
    error?: string;
}> {
    // Get current admin credentials
    const ADMIN_CREDENTIALS = getAdminCredentials();
    
    console.log('Login attempt:', { email, providedPasswordLength: password.length });
    
    // Check if account is locked
    if (isLockedOut(email)) {
        const remainingMinutes = getRemainingLockoutTime(email);
        return {
            success: false,
            error: `Account locked due to multiple failed attempts. Try again in ${remainingMinutes} minutes.`,
        };
    }

    // Trim whitespace from inputs
    const cleanEmail = email.trim().toLowerCase();
    const cleanAdminEmail = ADMIN_CREDENTIALS.email.trim().toLowerCase();

    // Validate credentials
    if (cleanEmail !== cleanAdminEmail) {
        recordFailedAttempt(email);
        console.log('Email mismatch:', { provided: cleanEmail, expected: cleanAdminEmail });
        return {
            success: false,
            error: 'Invalid email or password.',
        };
    }

    if (!validatePassword(password, ADMIN_CREDENTIALS.password)) {
        recordFailedAttempt(email);
        const attempts = failedAttempts.get(email);
        const remaining = MAX_FAILED_ATTEMPTS - (attempts?.count || 0);
        
        if (remaining > 0) {
            return {
                success: false,
                error: `Invalid email or password. ${remaining} attempt(s) remaining before lockout.`,
            };
        } else {
            return {
                success: false,
                error: `Account locked due to multiple failed attempts. Try again in ${getRemainingLockoutTime(email)} minutes.`,
            };
        }
    }

    // Clear failed attempts on successful login
    clearFailedAttempts(email);

    // Create session
    const user: User = { email: ADMIN_CREDENTIALS.email, role: 'admin' };
    const token = generateToken();
    currentSession = {
        user,
        token,
        expiresAt: Date.now() + SESSION_DURATION,
    };

    console.log('Login successful for:', email);

    return {
        success: true,
        user,
    };
}

/**
 * Login as student (simplified, no password required for demo)
 */
export async function loginStudent(email: string): Promise<{
    success: boolean;
    user?: User;
    error?: string;
}> {
    if (!email || !email.includes('@')) {
        return {
            success: false,
            error: 'Please provide a valid email address.',
        };
    }

    // Prevent students from using admin email
    const ADMIN_CREDENTIALS = getAdminCredentials();
    const cleanEmail = email.trim().toLowerCase();
    const cleanAdminEmail = ADMIN_CREDENTIALS.email.trim().toLowerCase();
    
    if (cleanEmail === cleanAdminEmail) {
        return {
            success: false,
            error: 'This email is reserved for admin access. Please use student login.',
        };
    }

    const user: User = { email, role: 'student' };
    const token = generateToken();
    currentSession = {
        user,
        token,
        expiresAt: Date.now() + SESSION_DURATION,
    };

    return {
        success: true,
        user,
    };
}

/**
 * Verify if current session is valid
 */
export function verifySession(): User | null {
    if (!currentSession) return null;
    
    // Check if session expired
    if (Date.now() > currentSession.expiresAt) {
        currentSession = null;
        return null;
    }

    return currentSession.user;
}

/**
 * Verify if current user is admin
 */
export function isAdmin(): boolean {
    const user = verifySession();
    return user?.role === 'admin';
}

/**
 * Logout current user
 */
export function logout(): void {
    currentSession = null;
}

/**
 * Get current user
 */
export function getCurrentUser(): User | null {
    return verifySession();
}

/**
 * Extend session (refresh token)
 */
export function extendSession(): boolean {
    if (!currentSession) return false;
    
    currentSession.expiresAt = Date.now() + SESSION_DURATION;
    return true;
}
